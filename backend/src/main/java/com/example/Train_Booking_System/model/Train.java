package com.example.Train_Booking_System.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "trains")
public class Train {
    @Id
    private String id;
    private String name;
    private String trainNumber;
    private String source;
    private String destination;
    private int totalSeats;
    private int coaches;
}
