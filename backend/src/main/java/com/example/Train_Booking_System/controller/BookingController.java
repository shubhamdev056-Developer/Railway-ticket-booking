package com.example.Train_Booking_System.controller;

import com.example.Train_Booking_System.dto.BookingRequest;
import com.example.Train_Booking_System.model.Booking;
import com.example.Train_Booking_System.service.BookingService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    private String getCurrentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        // Since we stored userId as a claim, it's safer to extract it from the JwtAuthFilter, but for simplicity,
        // we can fetch the user by email from the repository or rely on a custom auth object.
        // Let's assume we decode token and get ID in a utility, or we extract claims.
        // For simplicity here, we'll retrieve it via the user details if we want,
        // but let's pass it from a custom JwtUtil call or just lookup.
        return authentication.getName(); // Actually, getName is email here based on our setup.
    }

    // Since our BookingService needs userId, we should modify our JwtAuthFilter to populate userId securely
    // or we fetch user by email. We will fetch by email in a small helper method or pass the email.
    @Autowired
    private com.example.Train_Booking_System.repository.UserRepository userRepository;

    private String getUserIdFromAuth() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow().getId();
    }

    @PostMapping("/create")
    public ResponseEntity<Booking> createBooking(@Valid @RequestBody BookingRequest request) {
        return ResponseEntity.ok(bookingService.createBooking(getUserIdFromAuth(), request));
    }

    @PostMapping("/{id}/cancel")
    public ResponseEntity<Booking> cancelBooking(@PathVariable String id) {
        return ResponseEntity.ok(bookingService.cancelBooking(id, getUserIdFromAuth()));
    }

    @GetMapping("/user")
    public ResponseEntity<List<Booking>> getUserBookings() {
        return ResponseEntity.ok(bookingService.getUserBookings(getUserIdFromAuth()));
    }
}
