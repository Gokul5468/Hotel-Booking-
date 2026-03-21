package hotel_booking.hotel_booking.scheduler;

import hotel_booking.hotel_booking.entity.Booking;
import hotel_booking.hotel_booking.entity.BookingStatus;
import hotel_booking.hotel_booking.repository.BookingRepository;
import hotel_booking.hotel_booking.service.EmailService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class BookingScheduler {

    private static final Logger logger = LoggerFactory.getLogger(BookingScheduler.class);

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private EmailService emailService;

    // Executes chronologically every 5 seconds autonomously tracking exact checkout / checkin bounds.
    @Scheduled(fixedRate = 5000)
    @Transactional
    public void processBookingLifecycles() {
        LocalDateTime now = LocalDateTime.now();

        // 1. Convert CONFIRMED bookings into CHECKED_IN identically bounded by accurate exact time limits.
        List<Booking> readyForCheckIn = bookingRepository.findByStatusAndCheckInDateLessThanEqual(BookingStatus.CONFIRMED, now);
        for (Booking b : readyForCheckIn) {
            b.setStatus(BookingStatus.CHECKED_IN);
            logger.info("Autonomous Engine: Transitioned Booking {} to CHECKED_IN", b.getReservationNumber());
        }
        bookingRepository.saveAll(readyForCheckIn);

        // 2. Safely cycle transient CHECKED_IN or legacy CONFIRMED reservations into strictly completed instances securely terminating access.
        List<Booking> readyForCheckOutCheckedIn = bookingRepository.findByStatusAndCheckOutDateLessThanEqual(BookingStatus.CHECKED_IN, now);
        List<Booking> readyForCheckOutConfirmed = bookingRepository.findByStatusAndCheckOutDateLessThanEqual(BookingStatus.CONFIRMED, now);
        
        readyForCheckOutCheckedIn.addAll(readyForCheckOutConfirmed);

        for (Booking b : readyForCheckOutCheckedIn) {
            b.setStatus(BookingStatus.COMPLETED);
            logger.info("Autonomous Engine: Transitioned Booking {} to COMPLETED", b.getReservationNumber());
            
            // Dispatch the concluding follow-up Thank You email explicitly.
            emailService.sendCheckoutCompletionEmail(b.getUser().getEmail(), b.getUser().getUsername(), b);
        }
        bookingRepository.saveAll(readyForCheckOutCheckedIn);
    }
}
