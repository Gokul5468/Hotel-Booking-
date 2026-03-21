package hotel_booking.hotel_booking.config;

import org.springframework.context.annotation.Configuration;

import java.util.Arrays;
import java.util.List;

@Configuration
public class CitiesConfig {

    public static final List<String> CITIES = Arrays.asList(
            "Agra", "Ahmedabad", "Ajmer", "Aligarh", "Amritsar", 
            "Aurangabad", "Bengaluru", "Bhopal", "Bhubaneswar", "Chandigarh", 
            "Chennai", "Coimbatore", "Cuttack", "Dehradun", "Delhi", 
            "Dhanbad", "Faridabad", "Ghaziabad", "Goa", "Gurgaon", 
            "Guwahati", "Gwalior", "Hyderabad", "Indore", "Jabalpur", 
            "Jaipur", "Jalandhar", "Jammu", "Jodhpur", "Kanpur", 
            "Kochi", "Kolkata", "Kota", "Lucknow", "Ludhiana", 
            "Madurai", "Meerut", "Mumbai", "Mysore", "Nagpur", 
            "Nashik", "New Delhi", "Noida", "Patna", "Pune", 
            "Raipur", "Rajkot", "Ranchi", "Surat", "Thiruvananthapuram", 
            "Udaipur", "Vadodara", "Varanasi", "Vijayawada", "Visakhapatnam"
    );
}
