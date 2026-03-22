package com.example.Train_Booking_System.repository;

import com.example.Train_Booking_System.model.Schedule;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface ScheduleRepository extends MongoRepository<Schedule, String> {
    List<Schedule> findByTrainIdAndDate(String trainId, String date);
    List<Schedule> findByTrainIdInAndDate(List<String> trainIds, String date);
}
