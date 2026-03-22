package com.example.Train_Booking_System.repository;

import com.example.Train_Booking_System.model.Train;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface TrainRepository extends MongoRepository<Train, String> {
    List<Train> findBySourceIgnoreCaseAndDestinationIgnoreCase(String source, String destination);
}
