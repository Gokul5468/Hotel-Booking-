package hotel_booking.hotel_booking.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import hotel_booking.hotel_booking.entity.Booking;

@Service
public class EmailService {

    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    @Autowired
    private JavaMailSender mailSender;

    public void sendRegistrationConfirmation(String toEmail, String username) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("Registration Successful - Hotel Booking System");
            message.setText("Dear " + username + ",\n\n" +
                    "Welcome to Hotel Booking System! Your registration was successful.\n\n" +
                    "You can now login and start booking hotels.\n\n" +
                    "Best regards,\nHotel Booking Team");

            mailSender.send(message);
            logger.info("Registration email sent successfully to {}", toEmail);
        } catch (org.springframework.mail.MailAuthenticationException e) {
            logger.warn("Mail Authentication Failed for {}: If you are using Gmail, Google blocking the attempt is likely because you used your regular account password. You MUST generate and use a 16-character 'App Password' from your Google Account settings instead of your normal password!", toEmail);
        } catch (Exception e) {
            logger.error("Failed to send registration email to {}", toEmail, e);
        }
    }
    public void sendBookingConfirmation(String toEmail, String username, Booking booking) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("LuxeStay Booking Confirmed: " + booking.getReservationNumber());
            message.setText("Dear " + username + ",\n\n" +
                    "Your luxury stay has been successfully confirmed!\n\n" +
                    "Reservation Number: " + booking.getReservationNumber() + "\n" +
                    "Hotel: " + booking.getRoom().getHotel().getName() + "\n" +
                    "Room Type: " + booking.getRoom().getRoomType().name() + " Room\n" +
                    "Check-In: " + booking.getCheckInDate() + " at 02:00 PM\n" +
                    "Check-Out: " + booking.getCheckOutDate() + " by 11:00 AM\n" +
                    "Total Price Paid: $" + booking.getTotalPrice() + "\n\n" +
                    "Thank you for choosing LuxeStay!\nBest regards,\nLuxeStay Executive Team");

            mailSender.send(message);
            logger.info("Booking confirmation email cleanly sent to {}", toEmail);
        } catch (org.springframework.mail.MailAuthenticationException e) {
            logger.warn("Mail Authentication Failed for booking email. Gmail App Password not properly configured.");
        } catch (Exception e) {
            logger.error("Failed to send booking confirmation email to {}", toEmail, e);
        }
    }

    public void sendCheckoutCompletionEmail(String toEmail, String username, Booking booking) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("Hope you enjoyed your stay at " + booking.getRoom().getHotel().getName() + "!");
            message.setText("Dear " + username + ",\n\n" +
                    "Your reservation #" + booking.getReservationNumber() + " is now strictly completed as per your check-out timeline.\n\n" +
                    "We sincerely hope you thoroughly enjoyed extreme luxury and relaxation perfectly matched for your expectations at " + booking.getRoom().getHotel().getName() + ".\n\n" +
                    "Please consider choosing LuxeStay again for your next beautiful vacation or fast business trip!\n\n" +
                    "Warmest Regards,\nLuxeStay Executive Team");

            mailSender.send(message);
            logger.info("Checkout completion email cleanly sent to {}", toEmail);
        } catch (Exception e) {
            logger.error("Failed to cleanly send checkout completion email to {}", toEmail, e);
        }
    }
}
