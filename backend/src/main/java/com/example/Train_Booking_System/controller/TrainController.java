package com.example.Train_Booking_System.controller;

import com.example.Train_Booking_System.service.TrainService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/trains")
public class TrainController {

    @Autowired
    private TrainService trainService;

    @GetMapping("/search")
    public ResponseEntity<List<Map<String, Object>>> searchTrains(
            @RequestParam String source,
            @RequestParam String destination,
            @RequestParam String date) {
        return ResponseEntity.ok(trainService.searchTrains(source, destination, date));
    }

    @GetMapping("/{id}/availability")
    public ResponseEntity<Map<String, Object>> getAvailability(
            @PathVariable String id,
            @RequestParam String scheduleId) {
        return ResponseEntity.ok(trainService.getTrainAvailability(id, scheduleId));
    }
}
