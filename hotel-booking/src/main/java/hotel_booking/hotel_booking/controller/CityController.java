package hotel_booking.hotel_booking.controller;

import hotel_booking.hotel_booking.config.CitiesConfig;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/v1/cities")
public class CityController {

    @GetMapping
    public ResponseEntity<List<String>> getAllCities() {
        return ResponseEntity.ok(CitiesConfig.CITIES);
    }
}
