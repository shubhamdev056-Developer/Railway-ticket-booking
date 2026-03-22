package com.example.Train_Booking_System.config;

import com.example.Train_Booking_System.model.Schedule;
import com.example.Train_Booking_System.model.Seat;
import com.example.Train_Booking_System.model.Train;
import com.example.Train_Booking_System.repository.ScheduleRepository;
import com.example.Train_Booking_System.repository.SeatRepository;
import com.example.Train_Booking_System.repository.TrainRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private TrainRepository trainRepository;

    @Autowired
    private ScheduleRepository scheduleRepository;

    @Autowired
    private SeatRepository seatRepository;

    @Override
    public void run(String... args) throws Exception {
        if (trainRepository.count() == 0) {
            System.out.println("Initializing sample data...");

            List<Train> trains = new ArrayList<>(List.of(
                    new Train(null, "Rajdhani Express", "12951", "Mumbai", "Delhi", 60, 2),
                    new Train(null, "Shatabdi Express", "12009", "Mumbai", "Ahmedabad", 60, 2),
                    new Train(null, "Vande Bharat", "22436", "Delhi", "Varanasi", 60, 2),
                    new Train(null, "Duronto Express", "12239", "Mumbai", "Jaipur", 60, 2)
            ));
            
            trains = trainRepository.saveAll(trains);

            LocalDate today = LocalDate.now();
            List<String> dates = List.of(today.toString(), today.plusDays(1).toString(), today.plusDays(2).toString());

            for (Train train : trains) {
                for (String date : dates) {
                    Schedule schedule = new Schedule(null, train.getId(), date, "10:00", "18:00");
                    schedule = scheduleRepository.save(schedule);

                    List<Seat> seats = new ArrayList<>();
                    for (int coach = 1; coach <= train.getCoaches(); coach++) {
                        for (int seatNum = 1; seatNum <= 30; seatNum++) {
                            seats.add(new Seat(null, train.getId(), schedule.getId(), "C" + coach, seatNum, "AVAILABLE"));
                        }
                    }
                    seatRepository.saveAll(seats);
                }
            }
            System.out.println("Sample data initialized!");
        }
    }
}
