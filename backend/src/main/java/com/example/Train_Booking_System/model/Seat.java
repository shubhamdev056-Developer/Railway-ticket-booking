package com.example.Train_Booking_System.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "seats")
public class Seat {
    @Id
    private String id;
    private String trainId;
    private String scheduleId;
    private String coach;
    private int seatNumber;
    private String status; // AVAILABLE, BOOKED
}
