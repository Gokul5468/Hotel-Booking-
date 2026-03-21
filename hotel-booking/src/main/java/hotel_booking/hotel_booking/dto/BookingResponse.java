package hotel_booking.hotel_booking.dto;

import hotel_booking.hotel_booking.entity.BookingStatus;
import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
public class BookingResponse {
    private Long id;
    private Long hotelId;
    private String hotelName;
    private String roomType;
    private LocalDateTime checkInDate;
    private LocalDateTime checkOutDate;
    private BigDecimal totalPrice;
    private String reservationNumber;
    private BookingStatus status;
}
