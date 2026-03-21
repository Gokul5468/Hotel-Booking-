package hotel_booking.hotel_booking.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class BookingRequest {
    @NotNull
    private Long roomId;
    @NotNull
    private Long userId;
    @NotNull
    private LocalDateTime checkInDate;
    @NotNull
    private LocalDateTime checkOutDate;
}
