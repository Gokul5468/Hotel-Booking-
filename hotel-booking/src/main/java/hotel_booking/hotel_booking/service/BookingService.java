package hotel_booking.hotel_booking.service;

import hotel_booking.hotel_booking.dto.BookingRequest;
import hotel_booking.hotel_booking.dto.BookingResponse;
import hotel_booking.hotel_booking.entity.Booking;
import hotel_booking.hotel_booking.entity.BookingStatus;
import hotel_booking.hotel_booking.entity.Room;
import hotel_booking.hotel_booking.entity.User;
import hotel_booking.hotel_booking.exception.ResourceNotFoundException;
import hotel_booking.hotel_booking.exception.RoomNotAvailableException;
import hotel_booking.hotel_booking.repository.BookingRepository;
import hotel_booking.hotel_booking.repository.RoomRepository;
import hotel_booking.hotel_booking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private RoomRepository roomRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    @Transactional
    public BookingResponse createBooking(BookingRequest request) {
        Room room = roomRepository.findById(request.getRoomId())
                .orElseThrow(() -> new ResourceNotFoundException("Room not found"));
                
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (!request.getCheckOutDate().isAfter(request.getCheckInDate())) {
            throw new IllegalArgumentException("Check-out date must be after check-in date");
        }

        // 1. Find all CONFIRMED bookings for that room where dates overlap (PESSIMISTIC_WRITE lock)
        long overlappingBookings = bookingRepository.countOverlappingBookingsForUpdate(
                room.getId(), request.getCheckInDate(), request.getCheckOutDate());

        // 3. Available rooms = total_rooms - overlapping bookings
        long availableRooms = room.getTotalRooms() - overlappingBookings;

        // 4. Validate and throw
        if (availableRooms <= 0) {
            throw new RoomNotAvailableException("The selected room is fully booked for those dates.");
        }

        long nights = ChronoUnit.DAYS.between(request.getCheckInDate().toLocalDate(), request.getCheckOutDate().toLocalDate());
        if (nights == 0) nights = 1; // Charging a 1-night minimum safely on granular timestamps
        BigDecimal totalPrice = room.getPricePerNight().multiply(new BigDecimal(nights));
        
        String resNumber = "HB-" + LocalDateTime.now().getYear() + "-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase();

        Booking booking = new Booking();
        booking.setRoom(room);
        booking.setUser(user);
        booking.setCheckInDate(request.getCheckInDate());
        booking.setCheckOutDate(request.getCheckOutDate());
        booking.setTotalPrice(totalPrice);
        booking.setReservationNumber(resNumber);
        booking.setStatus(BookingStatus.CONFIRMED);

        Booking saved = bookingRepository.save(booking);
        
        // Dispatch Email immediately!
        emailService.sendBookingConfirmation(user.getEmail(), user.getUsername(), saved);

        return mapToResponse(saved);
    }
    
    public List<BookingResponse> getUserBookings(Long userId) {
        return bookingRepository.findByUserIdOrderByCreatedAtDesc(userId)
            .stream().map(this::mapToResponse).collect(Collectors.toList());
    }
    
    public BookingResponse getBooking(Long id) {
        Booking b = bookingRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
        return mapToResponse(b);
    }
    
    public List<BookingResponse> getAllBookings() {
        return bookingRepository.findAll().stream().map(this::mapToResponse).collect(Collectors.toList());
    }
    
    public BookingResponse cancelBooking(Long id) {
        Booking b = bookingRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
        b.setStatus(BookingStatus.CANCELLED);
        return mapToResponse(bookingRepository.save(b));
    }

    private BookingResponse mapToResponse(Booking b) {
        return BookingResponse.builder()
                .id(b.getId())
                .hotelId(b.getRoom().getHotel().getId())
                .hotelName(b.getRoom().getHotel().getName())
                .roomType(b.getRoom().getRoomType().name())
                .checkInDate(b.getCheckInDate())
                .checkOutDate(b.getCheckOutDate())
                .totalPrice(b.getTotalPrice())
                .reservationNumber(b.getReservationNumber())
                .status(b.getStatus())
                .build();
    }
}
