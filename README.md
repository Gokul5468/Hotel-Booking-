# Hotel Booking System

A full-stack hotel booking application built with React (Frontend) and Spring Boot (Backend), featuring role-based authentication, real-time room availability, email notifications, and a modern flat design UI.

## 🌟 Features

### Customer Features
- **Browse & Search**: Search hotels across 50+ major Indian cities
- **Smart Filters**: Filter by location, dates, price range, and amenities
- **Room Booking**: Book rooms with real-time availability checking
- **Guest Details**: Enter guest information (name, email, phone, adults, children)
- **Capacity Validation**: Automatic validation against room capacity
- **Email Confirmation**: Receive booking confirmation via email with all details
- **Booking Management**: View booking history and cancel upcoming reservations
- **Separate Login**: Dedicated customer login interface

### Admin Features
- **Hotel Management**: Add, edit, and manage hotels
- **Room Management**: Configure room types, pricing, and inventory
- **Booking Oversight**: View and manage all bookings across the system
- **Dashboard**: Overview of total bookings, revenue, and occupancy
- **Admin Portal**: Separate admin login with distinct interface
- **Cancel Authority**: Cancel any booking with admin privileges

### Technical Features
- **JWT Authentication**: Secure role-based access (CUSTOMER/ADMIN)
- **Double-Booking Prevention**: Pessimistic locking ensures data integrity
- **Email Notifications**: Async email sending with HTML templates
- **Responsive Design**: Modern flat design UI with Material-UI
- **MySQL Database**: Persistent data storage
- **RESTful APIs**: Clean API architecture with proper validation

---

## 🛠️ Tech Stack

### Frontend
- **React** 18.x
- **Material-UI** (MUI) 5.x
- **Axios** for API calls
- **React Router** for navigation
- **JavaScript** (ES6+)

### Backend
- **Java** 17
- **Spring Boot** 3.2+
- **Spring Data JPA** (Hibernate)
- **Spring Security** (JWT)
- **MySQL** 8.0+
- **JavaMailSender** (Email notifications)
- **Lombok** (Reduce boilerplate)
- **Maven** (Build tool)

---

## 📋 Prerequisites

- **Node.js** 16+ and npm
- **Java** 17+
- **MySQL** 8.0+
- **Maven** 3.6+
- **Gmail Account** (for email notifications)

---

## 🚀 Installation & Setup

### 1. Clone Repository
```bash
git clone https://github.com/Mahi-0708/hotel.git
cd hotel
```

### 2. Backend Setup

#### Configure MySQL Database
```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE hotel_booking_db;
```

#### Configure Application Properties
```bash
cd backend
```

Edit `src/main/resources/application.properties`:
```properties
# MySQL Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/hotel_booking_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD

# Email Configuration (Gmail)
spring.mail.username=your-email@gmail.com
spring.mail.password=YOUR_APP_PASSWORD
```

**Get Gmail App Password:**
1. Go to Google Account → Security
2. Enable 2-Step Verification
3. Generate App Password (Mail)
4. Use 16-character password in application.properties

#### Build and Run Backend
```bash
# Install dependencies and build
mvn clean install

# Run application
mvn spring-boot:run
```

Backend will start on **http://localhost:8080**

### 3. Frontend Setup
```bash
cd frontend
```

#### Install Dependencies
```bash
npm install
```

#### Configure API Base URL
Edit `src/services/api.js` (if needed):
```javascript
const API_BASE_URL = 'http://localhost:8080/api/v1';
```

#### Run Frontend
```bash
npm start
```

Frontend will start on **http://localhost:3000**

---

## 📁 Project Structure
```
hotel/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/hotel/booking/
│   │   │   │   ├── config/          # Configuration classes
│   │   │   │   │   ├── CitiesConfig.java
│   │   │   │   │   ├── SecurityConfig.java
│   │   │   │   │   └── AsyncConfig.java
│   │   │   │   ├── controller/      # REST Controllers
│   │   │   │   │   ├── AuthController.java
│   │   │   │   │   ├── HotelController.java
│   │   │   │   │   ├── BookingController.java
│   │   │   │   │   └── AdminController.java
│   │   │   │   ├── entity/          # JPA Entities
│   │   │   │   │   ├── User.java
│   │   │   │   │   ├── Hotel.java
│   │   │   │   │   ├── Room.java
│   │   │   │   │   └── Booking.java
│   │   │   │   ├── repository/      # JPA Repositories
│   │   │   │   ├── service/         # Business Logic
│   │   │   │   │   ├── AuthService.java
│   │   │   │   │   ├── HotelService.java
│   │   │   │   │   ├── BookingService.java
│   │   │   │   │   └── EmailService.java
│   │   │   │   ├── dto/             # Data Transfer Objects
│   │   │   │   ├── exception/       # Custom Exceptions
│   │   │   │   └── HotelBookingApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── auth/
    │   │   │   ├── LoginForm.jsx
    │   │   │   └── RegisterForm.jsx
    │   │   ├── hotels/
    │   │   │   ├── SearchBar.jsx
    │   │   │   ├── HotelCard.jsx
    │   │   │   └── HotelList.jsx
    │   │   ├── bookings/
    │   │   │   ├── BookingForm.jsx
    │   │   │   └── BookingCard.jsx
    │   │   ├── admin/
    │   │   │   ├── AddHotelForm.jsx
    │   │   │   └── AdminDashboard.jsx
    │   │   └── common/
    │   │       └── Navbar.jsx
    │   ├── pages/
    │   │   ├── HomePage.jsx
    │   │   ├── CustomerLoginPage.jsx
    │   │   ├── AdminLoginPage.jsx
    │   │   ├── HotelListPage.jsx
    │   │   ├── BookingPage.jsx
    │   │   └── MyBookingsPage.jsx
    │   ├── services/
    │   │   ├── authService.js
    │   │   ├── hotelService.js
    │   │   └── bookingService.js
    │   ├── utils/
    │   │   └── cities.js
    │   ├── theme/
    │   │   └── theme.js
    │   ├── App.js
    │   └── index.js
    ├── package.json
    └── README.md
```

---

## 🔑 API Endpoints

### Authentication
```
POST   /api/v1/auth/register          # Register new user
POST   /api/v1/auth/login             # Login (returns JWT)
```

### Hotels
```
GET    /api/v1/hotels/cities          # Get all cities
GET    /api/v1/hotels                 # Search hotels
GET    /api/v1/hotels/{id}            # Get hotel details
GET    /api/v1/hotels/{id}/rooms      # Get available rooms
```

### Bookings
```
POST   /api/v1/bookings               # Create booking
GET    /api/v1/bookings/user/{id}     # Get user bookings
PUT    /api/v1/bookings/{id}/cancel   # Cancel booking
```

### Admin
```
POST   /api/v1/admin/hotels           # Add hotel
POST   /api/v1/admin/hotels/{id}/rooms # Add room
GET    /api/v1/admin/bookings         # Get all bookings
PUT    /api/v1/admin/bookings/{id}/cancel # Admin cancel
```

---

## 👤 Default Users

The system seeds default users on first startup:

### Customer Account
- **Username**: `customer`
- **Password**: `customer123`
- **Role**: CUSTOMER

### Admin Account
- **Username**: `admin`
- **Password**: `admin123`
- **Role**: ADMIN

**Note**: Change these credentials in production!

---

## 🎨 UI/UX Design System

The application follows a **Flat Design System**:

- ✅ Zero shadows (no box-shadows anywhere)
- ✅ Bold color blocking for sections
- ✅ Outfit font (geometric sans-serif)
- ✅ Scale effects on hover (not shadows)
- ✅ Colored backgrounds on cards (#EFF6FF, #ECFDF5)
- ✅ Hard borders on focus (no glow rings)
- ✅ Typography-driven hierarchy

**Color Palette:**
- Primary: #3B82F6 (Blue)
- Secondary: #10B981 (Emerald)
- Accent: #F59E0B (Amber)
- Background: #FFFFFF (White)
- Muted: #F3F4F6 (Gray)

---

## 🧪 Testing

### Backend Tests
```bash
cd backend
mvn test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Manual Testing Checklist
- [ ] User registration and login
- [ ] Hotel search by city and dates
- [ ] Room availability calculation
- [ ] Booking creation with guest details
- [ ] Email confirmation receipt
- [ ] Booking cancellation
- [ ] Admin hotel management
- [ ] Role-based access control

---

## 🐛 Troubleshooting

### Database Connection Failed
```bash
# Check MySQL service is running
sudo systemctl status mysql

# Verify credentials in application.properties
# Ensure database exists
mysql -u root -p
SHOW DATABASES;
```

### Email Not Sending
- Verify Gmail App Password (not regular password)
- Check `spring.mail.username` and `spring.mail.password`
- Check spam folder for test emails
- Ensure 2-Step Verification is enabled on Google Account

### Frontend Can't Connect to Backend
- Verify backend is running on port 8080
- Check CORS configuration in SecurityConfig.java
- Verify API_BASE_URL in frontend services

### Port Already in Use
```bash
# Backend (8080)
lsof -i :8080
kill -9 <PID>

# Frontend (3000)
lsof -i :3000
kill -9 <PID>
```

---

## 📝 Key Features Implementation

### 1. Double-Booking Prevention
Uses pessimistic locking and transaction management:
```java
@Transactional
@Lock(LockModeType.PESSIMISTIC_WRITE)
public Booking createBooking(BookingRequest request) {
    // Atomic availability check and booking creation
}
```

### 2. Capacity Validation
```java
int totalGuests = numberOfAdults + numberOfChildren;
if (totalGuests > room.getMaxOccupancy()) {
    throw new InvalidRequestException("Exceeds capacity");
}
```

### 3. Email Confirmation
```java
@Async
public void sendBookingConfirmation(Booking booking) {
    // HTML email with booking details sent asynchronously
}
```

### 4. Role-Based Access
```java
@PreAuthorize("hasRole('ADMIN')")
public ResponseEntity<?> adminEndpoint() { }
```

---

## 🚀 Deployment

### Backend (Spring Boot)
```bash
# Build JAR
mvn clean package

# Run JAR
java -jar target/hotel-booking-0.0.1-SNAPSHOT.jar
```

### Frontend (React)
```bash
# Build for production
npm run build

# Serve build folder with nginx or serve
npx serve -s build
```

### Environment Variables (Production)
```bash
# Backend
export MYSQL_PASSWORD=your_production_password
export MAIL_PASSWORD=your_mail_app_password
export JWT_SECRET=your_secret_key

# Frontend
export REACT_APP_API_URL=https://your-api-domain.com
```

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Mahi**
- GitHub: [@Mahi-0708](https://github.com/Mahi-0708)

---

## 🙏 Acknowledgments

- Spring Boot Team for the excellent framework
- React Team for the powerful UI library
- Material-UI for the component library
- All contributors and supporters

---

## 📧 Contact

For any queries or support, please open an issue on GitHub.

---

**Happy Booking! 🏨**
