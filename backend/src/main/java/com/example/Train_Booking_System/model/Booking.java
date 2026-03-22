package com.example.Train_Booking_System.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "bookings")
public class Booking {
    @Id
    private String id;
    private String userId;
    private String trainId;
    private String scheduleId;
    private List<String> seatIds;
    private String bookingStatus; // CONFIRMED, CANCELLED
    private LocalDateTime bookingDate;
    private String trainName;
    private String source;
    private String destination;
    private String date;
    private String departureTime;
    private List<String> seatDetails;
}
