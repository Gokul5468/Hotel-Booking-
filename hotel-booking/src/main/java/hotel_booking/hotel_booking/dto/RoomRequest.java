package hotel_booking.hotel_booking.dto;

import hotel_booking.hotel_booking.entity.RoomType;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class RoomRequest {
    private Long hotelId;
    @NotNull
    private RoomType roomType;
    @NotNull
    private BigDecimal pricePerNight;
    @NotNull
    private Integer totalRooms;
    
    private Integer maxOccupancy;
    private String amenities; // JSON string
}
