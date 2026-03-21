package hotel_booking.hotel_booking.controller;

import hotel_booking.hotel_booking.dto.BookingResponse;
import hotel_booking.hotel_booking.dto.HotelRequest;
import hotel_booking.hotel_booking.dto.RoomRequest;
import hotel_booking.hotel_booking.entity.Hotel;
import hotel_booking.hotel_booking.entity.Room;
import hotel_booking.hotel_booking.service.BookingService;
import hotel_booking.hotel_booking.service.HotelService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/v1/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private HotelService hotelService;

    @Autowired
    private BookingService bookingService;

    @GetMapping("/hotels")
    public ResponseEntity<List<Hotel>> getAllHotels() {
        return ResponseEntity.ok(hotelService.getAllHotels());
    }

    @PostMapping("/hotels")
    public ResponseEntity<Hotel> addHotel(@Valid @RequestBody HotelRequest request) {
        return new ResponseEntity<>(hotelService.addHotel(request), HttpStatus.CREATED);
    }

    @PutMapping("/hotels/{id}")
    public ResponseEntity<Hotel> updateHotel(@PathVariable Long id, @Valid @RequestBody HotelRequest request) {
        return ResponseEntity.ok(hotelService.updateHotel(id, request));
    }

    @PostMapping("/hotels/{hotelId}/rooms")
    public ResponseEntity<Room> addRoom(@PathVariable Long hotelId, @Valid @RequestBody RoomRequest request) {
        return new ResponseEntity<>(hotelService.addRoom(hotelId, request), HttpStatus.CREATED);
    }
    
    @PutMapping("/rooms/{id}")
    public ResponseEntity<Room> updateRoom(@PathVariable Long id, @Valid @RequestBody RoomRequest request) {
        return ResponseEntity.ok(hotelService.updateRoom(id, request));
    }

    @GetMapping("/bookings")
    public ResponseEntity<List<BookingResponse>> getAllBookings() {
        return ResponseEntity.ok(bookingService.getAllBookings());
    }

    @PutMapping("/bookings/{id}/cancel")
    public ResponseEntity<BookingResponse> cancelBooking(@PathVariable Long id) {
        return ResponseEntity.ok(bookingService.cancelBooking(id));
    }
}
