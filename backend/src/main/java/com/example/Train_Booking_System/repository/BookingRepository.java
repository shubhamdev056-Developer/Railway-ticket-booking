package com.example.Train_Booking_System.repository;

import com.example.Train_Booking_System.model.Booking;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface BookingRepository extends MongoRepository<Booking, String> {
    List<Booking> findByUserIdOrderByBookingDateDesc(String userId);
}
