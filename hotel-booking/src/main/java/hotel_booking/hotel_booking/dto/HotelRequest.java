package hotel_booking.hotel_booking.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class HotelRequest {
    @NotBlank
    private String name;
    @NotBlank
    private String city;
    private String state;
    private String address;
    private String pincode;
    private BigDecimal rating;
    private String description;
    private String imageUrl;
    private String amenities; // JSON string
}
