package hotel_booking.hotel_booking.repository;

import hotel_booking.hotel_booking.entity.Booking;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserIdOrderByCreatedAtDesc(Long userId);
    
    List<Booking> findByRoomHotelId(Long hotelId);

    List<Booking> findByStatusAndCheckInDateLessThanEqual(hotel_booking.hotel_booking.entity.BookingStatus status, LocalDateTime date);
    List<Booking> findByStatusAndCheckOutDateLessThanEqual(hotel_booking.hotel_booking.entity.BookingStatus status, LocalDateTime date);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT COUNT(b) FROM Booking b WHERE b.room.id = :roomId " +
           "AND b.status != 'CANCELLED' " +
           "AND (b.checkInDate < :checkOut AND b.checkOutDate > :checkIn)")
    long countOverlappingBookingsForUpdate(@Param("roomId") Long roomId, 
                                           @Param("checkIn") LocalDateTime checkIn, 
                                           @Param("checkOut") LocalDateTime checkOut);
                                           
    @Query("SELECT COUNT(b) FROM Booking b WHERE b.room.id = :roomId " +
           "AND b.status != 'CANCELLED' " +
           "AND (b.checkInDate < :checkOut AND b.checkOutDate > :checkIn)")
    long countOverlappingBookings(@Param("roomId") Long roomId, 
                                  @Param("checkIn") LocalDateTime checkIn, 
                                  @Param("checkOut") LocalDateTime checkOut);
}
