package com.example.Train_Booking_System.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingRequest {
    @NotBlank(message = "Train ID is required")
    private String trainId;

    @NotBlank(message = "Schedule ID is required")
    private String scheduleId;

    @NotEmpty(message = "At least one seat must be selected")
    private List<String> seatIds;
}
