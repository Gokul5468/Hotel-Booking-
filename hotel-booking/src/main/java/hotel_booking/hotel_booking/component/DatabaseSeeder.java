package hotel_booking.hotel_booking.component;

import hotel_booking.hotel_booking.config.CitiesConfig;
import hotel_booking.hotel_booking.entity.Hotel;
import hotel_booking.hotel_booking.entity.Room;
import hotel_booking.hotel_booking.entity.RoomType;
import hotel_booking.hotel_booking.repository.HotelRepository;
import hotel_booking.hotel_booking.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    @Autowired
    private HotelRepository hotelRepository;

    @Autowired
    private RoomRepository roomRepository;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        System.out.println("\n🌱 Analyzing existing Database configuration for thorough Continental Seeding...");

        // If table has less than 50 hotels, user probably just wiped it using our ALTER commands.
        // We will natively forge precisely 100 unique hotels for EACH of the 50 cities! 5000 total hotels!
        if (hotelRepository.count() < 50) {
            System.out.println("🚀 Starting MASSIVE ASYMMETRICAL LUXURY HOTEL GENERATOR (5,000+ Distinct Properties)... This will take ~10 seconds.");

            List<Hotel> batchHotels = new ArrayList<>();
            List<Room> batchRooms = new ArrayList<>();

            String[] imageUrls = {
                "https://images.unsplash.com/photo-1542314831-c6a4d27d66f6?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1551882547-ff40c0d5b5df?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1517840901100-8179e982acb7?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=800&q=80"
            };

            String[] prefixes = {"The Grand", "Royal", "Luxury", "Taj", "Oberoi", "ITC", "Leela", "Trident", "Novotel", "JW Marriott", "Park Hyatt", "Radisson", "Fairmont", "Conrad", "W", "Roseate", "St. Regis"};
            String[] suffixes = {"Palace", "Resort & Spa", "Inn", "Suites", "Retreat", "Plaza", "Grand", "Boutique", "Residency", "Heights", "Oasis", "Lodge", "Mansion"};
            String[] midWords = {"Diamond", "Emerald", "Platinum", "Golden", "Crystal", "Ruby", "Sapphire", "Silver", "Imperial", "Majestic", "Opulent", "Sovereign"};

            Random rand = new Random();

            for (String city : CitiesConfig.CITIES) {
                // Determine a slight random variance between 100 to 120 hotels per location
                int hotelCountForCity = 100 + rand.nextInt(21);
                
                for (int i = 0; i < hotelCountForCity; i++) {
                    String prefix = prefixes[rand.nextInt(prefixes.length)];
                    String suffix = suffixes[rand.nextInt(suffixes.length)];
                    String mid = midWords[rand.nextInt(midWords.length)];
                    
                    // Creates completely unique combination names natively e.g. "The Grand Sapphire Palace Agra"
                    String hotelName = prefix + " " + mid + " " + suffix + " " + city + " " + (i+1);
                    
                    double rating = 3.5 + (rand.nextDouble() * 1.5); // Random rating from 3.5 to 5.0
                    BigDecimal bdRating = new BigDecimal(Double.toString(rating)).setScale(1, RoundingMode.HALF_UP);
                    
                    String imgUrl = imageUrls[rand.nextInt(imageUrls.length)];
                    String desc = "Experience the quintessential blend of premium luxury and unmatched relaxation at " + hotelName + ". Located perfectly in the heart of " + city + " for your extreme convenience and elite comfort.";
                    String amenities = "[\"Free WiFi\", \"Pool\", \"Luxury Spa\", \"Gym\", \"Fine Dining\", \"Room Service\"]";

                    Hotel h = new Hotel();
                    h.setName(hotelName);
                    h.setCity(city);
                    h.setState("Indian State");
                    h.setAddress("Prime Center, " + city);
                    h.setPincode(String.format("%06d", rand.nextInt(999999)));
                    h.setRating(bdRating);
                    h.setDescription(desc);
                    h.setAmenities(amenities);
                    h.setImageUrl(imgUrl);
                    
                    batchHotels.add(h);
                }
            }

            // Execute massive batch save for extreme speed
            List<Hotel> savedHotels = hotelRepository.saveAll(batchHotels);
            System.out.println("✅ Processed 5000+ Distinct Hotels in JVM memory! Injecting 15000+ Rooms gracefully...");

            for (Hotel sh : savedHotels) {
                batchRooms.add(createRoom(sh, RoomType.STANDARD, new BigDecimal(3000 + rand.nextInt(5000)), 20 + rand.nextInt(30), 2));
                batchRooms.add(createRoom(sh, RoomType.DELUXE, new BigDecimal(8000 + rand.nextInt(7000)), 10 + rand.nextInt(15), 3));
                batchRooms.add(createRoom(sh, RoomType.SUITE, new BigDecimal(18000 + rand.nextInt(15000)), 2 + rand.nextInt(8), 4));
            }

            roomRepository.saveAll(batchRooms);

            System.out.println("✅ Custom massive asymmetrical seeding fully synchronized! OVER 5,000 HOTELS DEPLOYED GLOBALLY.\n");
        } else {
            System.out.println("✅ Skipping asymmetrical massive seeder, DB currently holds properties.\n");
        }
    }

    private Room createRoom(Hotel hotel, RoomType type, BigDecimal price, int total, int maxGroup) {
        Room r = new Room();
        r.setHotel(hotel);
        r.setRoomType(type);
        r.setPricePerNight(price);
        r.setTotalRooms(total);
        r.setMaxOccupancy(maxGroup);
        r.setAmenities("[\"AC\", \"TV\", \"Room Service\"]");
        return r;
    }
}
