package com.example.Train_Booking_System.service;

import com.example.Train_Booking_System.model.Schedule;
import com.example.Train_Booking_System.model.Seat;
import com.example.Train_Booking_System.model.Train;
import com.example.Train_Booking_System.repository.ScheduleRepository;
import com.example.Train_Booking_System.repository.SeatRepository;
import com.example.Train_Booking_System.repository.TrainRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class TrainService {

    @Autowired
    private TrainRepository trainRepository;

    @Autowired
    private ScheduleRepository scheduleRepository;

    @Autowired
    private SeatRepository seatRepository;

    public List<Map<String, Object>> searchTrains(String source, String destination, String date) {
        List<Train> trains = trainRepository.findBySourceIgnoreCaseAndDestinationIgnoreCase(source, destination);

        if (trains.isEmpty()) {
            return List.of();
        }

        List<String> trainIds = trains.stream().map(Train::getId).collect(Collectors.toList());
        List<Schedule> schedules = scheduleRepository.findByTrainIdInAndDate(trainIds, date);

        return schedules.stream().map(schedule -> {
            Train train = trains.stream()
                    .filter(t -> t.getId().equals(schedule.getTrainId()))
                    .findFirst().orElse(null);

            if (train == null) return null;

            long availableSeats = seatRepository.findByScheduleIdAndStatus(schedule.getId(), "AVAILABLE").size();

            Map<String, Object> result = new HashMap<>();
            result.put("train", train);
            result.put("schedule", schedule);
            result.put("availableSeats", availableSeats);
            return result;
        }).filter(r -> r != null).collect(Collectors.toList());
    }

    public Map<String, Object> getTrainAvailability(String trainId, String scheduleId) {
        Train train = trainRepository.findById(trainId)
                .orElseThrow(() -> new RuntimeException("Train not found"));
        Schedule schedule = scheduleRepository.findById(scheduleId)
                .orElseThrow(() -> new RuntimeException("Schedule not found"));

        List<Seat> allSeats = seatRepository.findByScheduleId(scheduleId);
        List<Seat> availableSeats = allSeats.stream()
                .filter(s -> "AVAILABLE".equals(s.getStatus()))
                .collect(Collectors.toList());

        Map<String, Object> result = new HashMap<>();
        result.put("train", train);
        result.put("schedule", schedule);
        result.put("allSeats", allSeats);
        result.put("availableSeats", availableSeats);
        result.put("totalSeats", allSeats.size());
        result.put("availableCount", availableSeats.size());
        return result;
    }
}
