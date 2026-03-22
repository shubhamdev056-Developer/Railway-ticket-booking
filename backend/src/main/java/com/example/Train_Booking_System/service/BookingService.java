package com.example.Train_Booking_System.service;

import com.example.Train_Booking_System.dto.BookingRequest;
import com.example.Train_Booking_System.model.*;
import com.example.Train_Booking_System.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private SeatRepository seatRepository;

    @Autowired
    private TrainRepository trainRepository;

    @Autowired
    private ScheduleRepository scheduleRepository;

    public Booking createBooking(String userId, BookingRequest request) {
        // Validate seats are available
        List<Seat> seats = seatRepository.findByIdIn(request.getSeatIds());

        if (seats.size() != request.getSeatIds().size()) {
            throw new RuntimeException("One or more seats not found");
        }

        for (Seat seat : seats) {
            if (!"AVAILABLE".equals(seat.getStatus())) {
                throw new RuntimeException("Seat " + seat.getCoach() + "-" + seat.getSeatNumber() + " is already booked");
            }
        }

        // Mark seats as booked
        for (Seat seat : seats) {
            seat.setStatus("BOOKED");
            seatRepository.save(seat);
        }

        // Get train and schedule info
        Train train = trainRepository.findById(request.getTrainId())
                .orElseThrow(() -> new RuntimeException("Train not found"));
        Schedule schedule = scheduleRepository.findById(request.getScheduleId())
                .orElseThrow(() -> new RuntimeException("Schedule not found"));

        // Build seat details
        List<String> seatDetails = seats.stream()
                .map(s -> s.getCoach() + "-" + s.getSeatNumber())
                .collect(Collectors.toList());

        // Create booking
        Booking booking = new Booking();
        booking.setUserId(userId);
        booking.setTrainId(request.getTrainId());
        booking.setScheduleId(request.getScheduleId());
        booking.setSeatIds(request.getSeatIds());
        booking.setBookingStatus("CONFIRMED");
        booking.setBookingDate(LocalDateTime.now());
        booking.setTrainName(train.getName());
        booking.setSource(train.getSource());
        booking.setDestination(train.getDestination());
        booking.setDate(schedule.getDate());
        booking.setDepartureTime(schedule.getDepartureTime());
        booking.setSeatDetails(seatDetails);

        return bookingRepository.save(booking);
    }

    public Booking cancelBooking(String bookingId, String userId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (!booking.getUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized: You can only cancel your own bookings");
        }

        if ("CANCELLED".equals(booking.getBookingStatus())) {
            throw new RuntimeException("Booking is already cancelled");
        }

        // Release seats
        List<Seat> seats = seatRepository.findByIdIn(booking.getSeatIds());
        for (Seat seat : seats) {
            seat.setStatus("AVAILABLE");
            seatRepository.save(seat);
        }

        booking.setBookingStatus("CANCELLED");
        return bookingRepository.save(booking);
    }

    public List<Booking> getUserBookings(String userId) {
        return bookingRepository.findByUserIdOrderByBookingDateDesc(userId);
    }
}
