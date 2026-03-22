package com.example.Train_Booking_System.repository;

import com.example.Train_Booking_System.model.Seat;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface SeatRepository extends MongoRepository<Seat, String> {
    List<Seat> findByScheduleIdAndStatus(String scheduleId, String status);
    List<Seat> findByScheduleId(String scheduleId);
    List<Seat> findByIdIn(List<String> ids);
}
