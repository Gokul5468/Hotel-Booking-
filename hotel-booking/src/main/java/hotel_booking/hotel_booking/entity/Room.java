package hotel_booking.hotel_booking.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Table(name = "rooms")
@Data
@NoArgsConstructor
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "hotel_id", nullable = false)
    private Hotel hotel;

    @Enumerated(EnumType.STRING)
    @Column(name = "room_type", nullable = false)
    private RoomType roomType;

    @NotNull
    @Column(name = "price_per_night", nullable = false)
    private BigDecimal pricePerNight;

    @NotNull
    @Column(name = "total_rooms", nullable = false)
    private Integer totalRooms;

    @Column(name = "max_occupancy")
    private Integer maxOccupancy;

    @Column(columnDefinition = "JSON")
    private String amenities;
}
