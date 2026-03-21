# 🏨 Hotel Booking (LuxeStay) — Full Project Documentation

## Project Overview

**LuxeStay** is a full-stack hotel booking web application with:
- **Backend**: Spring Boot 4 (Java 21), MySQL, Spring Security + JWT
- **Frontend**: React 18 + Vite, Material UI (MUI), Axios
- **Database**: MySQL (via JPA/Hibernate with auto schema generation)

The app supports two user roles — **Customer** and **Admin** — with a full booking lifecycle, automated email notifications, and a city-based hotel search across 50+ Indian cities.

---

## ✅ Features Implemented

### 👤 Authentication & Authorization
- User **signup** with email uniqueness check
- User **login** with JWT token returned
- JWT stored in `localStorage`, attached to every API call via Axios interceptors
- **Role-based access control**: `ROLE_USER` and `ROLE_ADMIN`
- Protected routes on the frontend — admin sections locked to ROLE_ADMIN
- Registration sends a **welcome email** automatically

### 🏨 Hotel Management
- 5000+ hotels seeded automatically across **50 Indian cities** (100 per city)
- Hotels include: name, city, state, address, pincode, rating (1–5), description, image, amenities (JSON)
- Search hotels by **city, check-in/checkout dates, min/max price**
- City index (`idx_hotel_city`) on the hotels table for fast queries
- View hotel details including available rooms

### 🛏️ Room Management
- Rooms belong to hotels; types: `STANDARD`, `DELUXE`, `SUITE`
- Each room has: price per night, total rooms, max occupancy, amenities
- Real-time **availability check** using pessimistic DB locking
- Rooms filter based on overlapping bookings for selected dates

### 📅 Booking System
- Customers can select available rooms and dates to create a booking
- Auto-generates a unique **Reservation Number** (format: `HB-2025-XXXXXX`)
- Calculates **total price** (nights × price per night)
- Booking confirmation **email sent immediately** on successful booking
- Bookings listed on "My Bookings" page for users
- Admin can view **all bookings** and cancel any booking

### 🔄 Booking Lifecycle Scheduler
- Runs every **5 seconds** automatically
- Transitions: `CONFIRMED` → `CHECKED_IN` (when check-in date arrives)
- Transitions: `CHECKED_IN` / `CONFIRMED` → `COMPLETED` (when checkout date passes)
- Sends a **"Thank You" email** when checkout completes

### 📧 Email Notifications
- **Registration email**: Welcome message on signup
- **Booking confirmation**: Full booking details by email after booking
- **Checkout completion**: Thank-you email after stay is completed
- Gracefully handles Gmail App Password errors (logs warnings instead of crashing)

### 🛡️ Admin Dashboard
- Admin-only panel with stats and management tools
- Add new hotels (with all fields: name, city, rating, image, amenities)
- Add rooms to hotels
- View all hotels
- View all bookings and cancel them

### 🌐 City Search (50+ Cities)
- `CitiesConfig` holds a curated list of 50+ Indian cities
- City autocomplete on the frontend (MUI Autocomplete)
- `CityController` exposes `/api/v1/cities` endpoint

### 🔐 Security
- Passwords hashed with BCrypt
- JWT token validation on every protected request
- `AuthEntryPointJwt` handles unauthorized access (401 response)
- CORS configured to allow all origins (dev mode)

---

## 🗄️ Database Schema

| Table | Key Fields |
|-------|-----------|
| `users` | id, username (unique), email (unique), password, role |
| `hotels` | id, name, city, state, address, pincode, rating, description, image_url, amenities (JSON), created_at |
| `rooms` | id, hotel_id, room_type, price_per_night, total_rooms, max_occupancy, amenities |
| `bookings` | id, room_id, user_id, check_in_date, check_out_date, total_price, reservation_number, status, created_at |

**Indexes:**
- `idx_hotel_city` on `hotels.city`
- `idx_booking_room_dates` on `bookings(room_id, check_in_date, check_out_date)`

---

## 📁 Backend File Breakdown

**`hotel-booking/src/main/java/hotel_booking/hotel_booking/`**

---

### 🚪 Entry Point

| File | What It Does |
|------|-------------|
| `HotelBookingApplication.java` | Spring Boot entry point. Boots the application and enables scheduling. |

---

### 📦 Entity Layer (`entity/`)

| File | What It Does |
|------|-------------|
| `User.java` | JPA entity for users. Fields: id, username, email, password, role. Unique constraints on username and email. Default role is `ROLE_USER`. |
| `Hotel.java` | JPA entity for hotels. Fields: id, name, city, state, address, pincode, rating (BigDecimal 1–5), description, image_url, amenities (JSON), created_at. |
| `Room.java` | JPA entity for rooms. Linked to a Hotel. Type (STANDARD/DELUXE/SUITE), price per night, total rooms, max occupancy, amenities. |
| `Booking.java` | JPA entity for bookings. Links a Room and a User. Tracks check-in/out dates, total price, unique reservation number, and status. |
| `Role.java` | Enum: `ROLE_USER`, `ROLE_ADMIN` |
| `RoomType.java` | Enum: `STANDARD`, `DELUXE`, `SUITE` |
| `BookingStatus.java` | Enum: `CONFIRMED`, `CHECKED_IN`, `COMPLETED`, `CANCELLED` |

---

### 🌐 Controller Layer (`controller/`)

| File | Endpoints | What It Does |
|------|-----------|-------------|
| `AuthController.java` | `POST /api/auth/login`, `POST /api/auth/signup` | Handles user login (returns JWT + user info) and registration (saves user, sends welcome email). |
| `HotelController.java` | `GET /api/v1/hotels`, `GET /api/v1/hotels/{id}`, `GET /api/v1/hotels/{id}/rooms` | Public hotel search by city/dates/price; get hotel details; get available rooms for dates. |
| `BookingController.java` | `POST /api/v1/bookings`, `GET /api/v1/bookings/user/{userId}`, `GET /api/v1/bookings/{id}` | Create booking (authenticated), get user's bookings, get booking details. |
| `AdminController.java` | `GET/POST /api/v1/admin/hotels`, `POST /api/v1/admin/hotels/{id}/rooms`, `GET/PUT /api/v1/admin/bookings` | ADMIN ONLY — manage hotels, add rooms, view/cancel all bookings. |
| `CityController.java` | `GET /api/v1/cities` | Returns the full list of supported cities for autocomplete. |

---

### ⚙️ Service Layer (`service/`)

| File | What It Does |
|------|-------------|
| `HotelService.java` | Search hotels by city/dates/price (in-memory filter for MVP). Get hotel, all hotels, available rooms, add/update hotel and rooms. |
| `BookingService.java` | Create booking with pessimistic locking to prevent double-booking. Calculates nights and total price. Generates reservation number. Dispatches confirmation email. Get/cancel/list bookings. |
| `EmailService.java` | Three email types: registration confirmation, booking confirmation (with full details), and checkout completion. Gracefully handles Gmail auth errors. |

---

### 🗃️ Repository Layer (`repository/`)

| File | What It Does |
|------|-------------|
| `UserRepository.java` | JPA repo for users. Custom: `existsByUsername()`, `existsByEmail()`, `findByUsername()`. |
| `HotelRepository.java` | JPA repo for hotels. Custom: `findByCityContainingIgnoreCase()`. |
| `RoomRepository.java` | JPA repo for rooms. Custom: `findByHotelId()`. |
| `BookingRepository.java` | JPA repo for bookings. Custom queries: count overlapping bookings (with PESSIMISTIC_WRITE lock), find by user, find by status + date for scheduler transitions. |

---

### 📤 DTO Layer (`dto/`)

| File | What It Does |
|------|-------------|
| `BookingRequest.java` | Input for creating a booking: roomId, userId, checkInDate, checkOutDate. |
| `BookingResponse.java` | Output for booking data: id, hotelId, hotelName, roomType, dates, totalPrice, reservationNumber, status. |
| `HotelRequest.java` | Input for creating/updating a hotel: name, city, state, address, pincode, rating, description, imageUrl, amenities. |
| `RoomRequest.java` | Input for creating/updating a room: roomType, pricePerNight, totalRooms, maxOccupancy, amenities. |

---

### 🔒 Security (`security/`)

| File | What It Does |
|------|-------------|
| `WebSecurityConfig.java` | Configures Spring Security: public vs. protected routes, BCrypt password encoder, CORS, JWT filter. Admin paths secured to ROLE_ADMIN. |
| `jwt/JwtUtils.java` | Generates and validates JWT tokens using HMAC-SHA secret key. Extracts username from token. |
| `jwt/AuthTokenFilter.java` | OncePerRequestFilter — extracts JWT from Authorization header, validates, and sets Spring Security context. |
| `jwt/AuthEntryPointJwt.java` | Handles unauthorized access — returns a 401 JSON error response. |
| `services/UserDetailsImpl.java` | Spring Security UserDetails implementation wrapping the User entity. |
| `services/UserDetailsServiceImpl.java` | Loads user by username from the database for Spring Security authentication. |

---

### 🌱 Components (`component/`)

| File | What It Does |
|------|-------------|
| `AdminSeeder.java` | Runs on startup. Creates a default admin account (`admin` / `admin123`) if none exists. |
| `DatabaseSeeder.java` | Runs on startup. If fewer than 50 hotels exist, generates **5000+ hotels** (100 per city × 50 cities) with randomized names, ratings, and images. Also generates 3 room types per hotel (15000+ rooms total). Skips if DB already populated. |

---

### ⏰ Scheduler (`scheduler/`)

| File | What It Does |
|------|-------------|
| `BookingScheduler.java` | Runs every 5 seconds. Automatically transitions CONFIRMED → CHECKED_IN when check-in time arrives; transitions CHECKED_IN/CONFIRMED → COMPLETED when checkout time passes. Sends checkout thank-you email on completion. |

---

### ⚙️ Config (`config/`)

| File | What It Does |
|------|-------------|
| `CitiesConfig.java` | Static list of 50+ Indian cities (Mumbai, Delhi, Bengaluru, Hyderabad, etc.) used by the seeder and city endpoint. |

---

### 📨 Payload (`payload/`)
Request/Response POJOs for the auth API:
- `LoginRequest.java` — username + password
- `SignupRequest.java` — username + email + password
- `JwtResponse.java` — token + user id + username + email + role
- `MessageResponse.java` — simple message wrapper

---

### ⚠️ Exception (`exception/`)
- `ResourceNotFoundException.java` — thrown when a hotel/room/booking is not found (maps to 404)
- `RoomNotAvailableException.java` — thrown when no available rooms for chosen dates (maps to 409)

---

## 📁 Frontend File Breakdown

**`frontend-hotel/src/`**

---

### 🔑 Core Files

| File | What It Does |
|------|-------------|
| `main.jsx` | React app entry point. Mounts `<App />` into the DOM. |
| `App.jsx` | Root component. Sets up MUI ThemeProvider, React Router, AuthProvider, and defines all routes. Includes `ProtectedRoute` component that redirects unauthenticated users and non-admin users appropriately. |
| `AuthContext.jsx` | React Context for global auth state. Exposes `user`, `login()`, `signup()`, `logout()`. Restores session from localStorage on mount. Used by all components via `useAuth()` hook. |
| `theme.js` | MUI custom theme configuration (colors, typography). |
| `index.css` | Global CSS styles. |
| `App.css` | App-level styles. |

---

### 🌐 Services (`services/`)

| File | What It Does |
|------|-------------|
| `api.js` | Axios instance pointing to `http://localhost:8080`. Adds JWT Bearer token to every request automatically via interceptor. Exports 4 service objects: `authService`, `hotelService`, `bookingService`, `adminService`. |

**Service Methods Summary:**
- `authService`: `login()`, `signup()`, `logout()`, `getCurrentUser()`
- `hotelService`: `searchHotels(city, checkIn, checkOut, minPrice, maxPrice)`, `getHotel(id)`, `getAvailableRooms(hotelId, checkIn, checkOut)`
- `bookingService`: `createBooking()`, `getUserBookings(userId)`, `getBookingDetails(bookingId)`
- `adminService`: `getAllHotels()`, `addHotel()`, `addRoom(hotelId)`, `getAllBookings()`, `cancelBooking(bookingId)`

---

### 🧩 Components (`components/`)

| File | What It Does |
|------|-------------|
| `Navbar.jsx` | Top navigation bar. Shows brand name (LuxeStay), nav links (Home, Hotels). Shows Login/Sign Up buttons when logged out; shows username + Logout + My Bookings (+ Admin link for admins) when logged in. |

---

### 📄 Pages (`pages/`)

| File | Route | What It Does |
|------|-------|-------------|
| `LandingPage.jsx` | `/` (redirects to HomePage) | Initial landing view. |
| `HomePage.jsx` | `/` | Main search page. Has city autocomplete (fetches from `/api/v1/cities`), date pickers, price filter. Navigates to hotel list with search params. |
| `HotelListPage.jsx` | `/hotels` | Shows grid of hotel cards filtered by search criteria. Each card shows name, city, rating, price from, and a "Book Now" button. |
| `HotelDetailsPage.jsx` | `/hotels/:id` | Full hotel details page. Shows description, amenities, image. Lists available rooms with Book button per room. Triggers booking flow. |
| `BookingPage.jsx` | (internal) | Intermediate booking step (room selection confirmation). |
| `BookingConfirmationPage.jsx` | `/booking/:bookingId/confirm` | Shows full booking confirmation details after a successful booking — reservation number, hotel, room type, dates, total price. Protected (login required). |
| `MyBookingsPage.jsx` | `/my-bookings` | Shows all bookings for the logged-in user. Shows status badge (CONFIRMED/CHECKED_IN/COMPLETED/CANCELLED), dates, price, reservation number. Protected (login required). |
| `LoginPage.jsx` | `/login` | Login form. On success, saves token + user to localStorage via AuthContext. |
| `SignupPage.jsx` | `/signup` | Signup form with username, email, password. Redirects to login on success. |

---

### 🛠️ Admin Pages (`pages/admin/`)

| File | Route | What It Does |
|------|-------|-------------|
| `AdminDashboardPage.jsx` | `/admin/*` | Full admin control panel. Tabs for: Overview (stats), Hotels (list + add), Add Room, All Bookings (view + cancel). Protected — redirects non-admins. |

---

## 🔄 Key Data Flows

### Booking Flow
```
User searches (city + dates) → HotelListPage 
  → clicks hotel → HotelDetailsPage (loads available rooms) 
  → clicks Book → BookingService.createBooking() 
  → backend validates availability (pessimistic lock) 
  → saves booking, sends confirmation email 
  → BookingConfirmationPage shows result
```

### Booking Lifecycle
```
CONFIRMED 
  → (check-in time arrives, scheduler runs) → CHECKED_IN 
  → (checkout time passes, scheduler runs) → COMPLETED + sends thank-you email
  OR → (admin cancels) → CANCELLED
```

### Authentication Flow
```
POST /api/auth/login → JWT returned 
  → stored in localStorage 
  → Axios interceptor attaches to all future requests 
  → Protected routes check AuthContext.user
```

---

## 🧰 Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| Backend Framework | Spring Boot 4 |
| Language | Java 21 |
| Security | Spring Security + JWT (jjwt 0.11.5) |
| Database | MySQL 8 |
| ORM | Spring Data JPA / Hibernate |
| Email | Spring Boot Starter Mail (SMTP/Gmail) |
| Build Tool | Maven |
| Frontend Framework | React 18 + Vite |
| UI Library | Material UI (MUI) v5 |
| HTTP Client | Axios |
| Routing | React Router v6 |
| Code Reduction | Lombok (backend) |
