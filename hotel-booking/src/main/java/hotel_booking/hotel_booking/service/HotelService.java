package hotel_booking.hotel_booking.service;

import hotel_booking.hotel_booking.dto.HotelRequest;
import hotel_booking.hotel_booking.dto.RoomRequest;
import hotel_booking.hotel_booking.entity.Hotel;
import hotel_booking.hotel_booking.entity.Room;
import hotel_booking.hotel_booking.exception.ResourceNotFoundException;
import hotel_booking.hotel_booking.repository.BookingRepository;
import hotel_booking.hotel_booking.repository.HotelRepository;
import hotel_booking.hotel_booking.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class HotelService {

    @Autowired
    private HotelRepository hotelRepository;

    @Autowired
    private RoomRepository roomRepository;

    @Autowired
    private BookingRepository bookingRepository;

    public List<Hotel> searchHotels(String city, LocalDateTime checkIn, LocalDateTime checkOut, Double minPrice, Double maxPrice) {
        List<Hotel> hotels = hotelRepository.findByCityContainingIgnoreCase(city == null ? "" : city);
        
        // In a real optimized scenario, this would be a complex spec/query joined with rooms, but filtering in memory for MVP
        return hotels.stream().filter(hotel -> {
            List<Room> rooms = roomRepository.findByHotelId(hotel.getId());
            boolean hasValidRoom = rooms.stream().anyMatch(room -> {
                boolean priceMatch = true;
                if (minPrice != null && room.getPricePerNight().doubleValue() < minPrice) priceMatch = false;
                if (maxPrice != null && room.getPricePerNight().doubleValue() > maxPrice) priceMatch = false;
                
                if (priceMatch && checkIn != null && checkOut != null) {
                    long overlapping = bookingRepository.countOverlappingBookings(room.getId(), checkIn, checkOut);
                    return (room.getTotalRooms() - overlapping) > 0;
                }
                return priceMatch;
            });
            return hasValidRoom;
        }).collect(Collectors.toList());
    }

    public Hotel getHotel(Long id) {
        return hotelRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hotel not found with id " + id));
    }

    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    public List<Room> getAvailableRooms(Long hotelId, LocalDateTime checkIn, LocalDateTime checkOut) {
        if (!hotelRepository.existsById(hotelId)) {
            throw new ResourceNotFoundException("Hotel not found");
        }
        List<Room> rooms = roomRepository.findByHotelId(hotelId);
        
        if (checkIn == null || checkOut == null) return rooms;
        
        return rooms.stream().filter(room -> {
            long overlapping = bookingRepository.countOverlappingBookings(room.getId(), checkIn, checkOut);
            return (room.getTotalRooms() - overlapping) > 0;
        }).collect(Collectors.toList());
    }

    public Hotel addHotel(HotelRequest request) {
        Hotel hotel = new Hotel();
        hotel.setName(request.getName());
        hotel.setCity(request.getCity());
        hotel.setState(request.getState());
        hotel.setAddress(request.getAddress());
        hotel.setPincode(request.getPincode());
        hotel.setRating(request.getRating());
        hotel.setDescription(request.getDescription());
        hotel.setImageUrl(request.getImageUrl());
        hotel.setAmenities(request.getAmenities());
        return hotelRepository.save(hotel);
    }

    public Hotel updateHotel(Long id, HotelRequest request) {
        Hotel hotel = getHotel(id);
        hotel.setName(request.getName());
        hotel.setCity(request.getCity());
        hotel.setState(request.getState());
        hotel.setAddress(request.getAddress());
        hotel.setPincode(request.getPincode());
        hotel.setRating(request.getRating());
        hotel.setDescription(request.getDescription());
        hotel.setImageUrl(request.getImageUrl());
        hotel.setAmenities(request.getAmenities());
        return hotelRepository.save(hotel);
    }

    public Room addRoom(Long hotelId, RoomRequest request) {
        Hotel hotel = getHotel(hotelId);
        Room room = new Room();
        room.setHotel(hotel);
        room.setRoomType(request.getRoomType());
        room.setPricePerNight(request.getPricePerNight());
        room.setTotalRooms(request.getTotalRooms());
        room.setMaxOccupancy(request.getMaxOccupancy());
        room.setAmenities(request.getAmenities());
        return roomRepository.save(room);
    }
    
    public Room updateRoom(Long roomId, RoomRequest request) {
        Room room = roomRepository.findById(roomId)
            .orElseThrow(() -> new ResourceNotFoundException("Room not found"));
        room.setRoomType(request.getRoomType());
        room.setPricePerNight(request.getPricePerNight());
        room.setTotalRooms(request.getTotalRooms());
        room.setMaxOccupancy(request.getMaxOccupancy());
        room.setAmenities(request.getAmenities());
        return roomRepository.save(room);
    }
}
