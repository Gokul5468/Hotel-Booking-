package hotel_booking.hotel_booking.component;

import hotel_booking.hotel_booking.entity.Role;
import hotel_booking.hotel_booking.entity.User;
import hotel_booking.hotel_booking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@luxestay.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ROLE_ADMIN);
            
            userRepository.save(admin);
            System.out.println("\n🔥 Default Admin account precisely injected! Username: 'admin' | Password: 'admin123'\n");
        }
    }
}
