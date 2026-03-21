import axios from 'axios';

const API_URL = 'http://localhost:8080/api/v1/';
const AUTH_URL = 'http://localhost:8080/api/auth/';

const api = axios.create({
  baseURL: API_URL,
});

const authApi = axios.create({
  baseURL: AUTH_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = 'Bearer ' + token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const authService = {
  login: (username, password) => {
    return authApi.post('login', { username, password })
      .then(response => {
        if (response.data.token) {
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
      });
  },
  signup: (username, email, password) => {
    return authApi.post('signup', { username, email, password });
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    if (userStr) return JSON.parse(userStr);
    return null;
  }
};

export const hotelService = {
  searchHotels: (city, checkIn, checkOut, minPrice, maxPrice) => {
    let url = `hotels?`;
    if (city) url += `city=${city}&`;
    if (checkIn) url += `checkIn=${checkIn}&`;
    if (checkOut) url += `checkOut=${checkOut}&`;
    if (minPrice) url += `minPrice=${minPrice}&`;
    if (maxPrice) url += `maxPrice=${maxPrice}`;
    return api.get(url);
  },
  getHotel: (id) => api.get(`hotels/${id}`),
  getAvailableRooms: (hotelId, checkIn, checkOut) => {
    let url = `hotels/${hotelId}/rooms?`;
    if (checkIn && checkOut) url += `checkIn=${checkIn}&checkOut=${checkOut}`;
    return api.get(url);
  }
};

export const bookingService = {
  createBooking: (bookingData) => api.post('bookings', bookingData),
  getUserBookings: (userId) => api.get(`bookings/user/${userId}`),
  getBookingDetails: (bookingId) => api.get(`bookings/${bookingId}`)
};

export const adminService = {
  getAllHotels: () => api.get('admin/hotels'),
  addHotel: (hotelData) => api.post('admin/hotels', hotelData),
  addRoom: (hotelId, roomData) => api.post(`admin/hotels/${hotelId}/rooms`, roomData),
  getAllBookings: () => api.get('admin/bookings'),
  cancelBooking: (bookingId) => api.put(`admin/bookings/${bookingId}/cancel`)
};

export default api;
