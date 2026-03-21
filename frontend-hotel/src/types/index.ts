export interface User {
    id: number;
    username: string;
    email: string;
    role: 'ROLE_USER' | 'ROLE_ADMIN';
    token?: string;
}

export interface Hotel {
    id: number;
    name: string;
    location: string;
    rating: number;
    description: string;
    amenities: string; // JSON string in backend, but frontend parses it or treats as string
}

export interface Room {
    id: number;
    hotel: Hotel;
    roomType: 'STANDARD' | 'DELUXE' | 'SUITE';
    pricePerNight: number;
    totalRooms: number;
    maxOccupancy: number;
    amenities: string;
}

export interface Booking {
    id: number;
    hotelName: string;
    roomType: string;
    checkInDate: string;
    checkOutDate: string;
    totalPrice: number;
    reservationNumber: string;
    status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
}
