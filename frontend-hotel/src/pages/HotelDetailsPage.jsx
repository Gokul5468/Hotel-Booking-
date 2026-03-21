import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Grid, Card, CardContent, Button, Box, CircularProgress, Divider, Alert, Chip } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { hotelService, bookingService } from '../services/api';
import { useAuth } from '../AuthContext';

const HotelDetailsPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [hotel, setHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingError, setBookingError] = useState('');
  
  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [hotelRes, roomsRes] = await Promise.all([
          hotelService.getHotel(id),
          hotelService.getAvailableRooms(id, checkIn, checkOut)
        ]);
        setHotel(hotelRes.data);
        setRooms(roomsRes.data);
      } catch (err) {
        console.error("Error fetching details", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, checkIn, checkOut]);

  const handleBookRoom = async (roomId) => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (!checkIn || !checkOut) {
      setBookingError('Please enter check-in and check-out dates to book a room.');
      return;
    }

    try {
      const res = await bookingService.createBooking({
        roomId,
        userId: user.id,
        checkInDate: checkIn,
        checkOutDate: checkOut
      });
      navigate(`/booking/${res.data.id}/confirm`, { state: { booking: res.data } });
    } catch (err) {
      setBookingError(err.response?.data?.message || 'Failed to book room. It may no longer be available.');
    }
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;
  if (!hotel) return <Typography variant="h5" textAlign="center" mt={10}>Hotel not found.</Typography>;

  const amenities = hotel.amenities ? JSON.parse(hotel.amenities) : [];

  return (
    <Container sx={{ py: 6 }}>
      {bookingError && <Alert severity="error" sx={{ mb: 4 }}>{bookingError}</Alert>}
      
      <Box sx={{ mb: 6 }}>
        <Box 
          sx={{ 
            width: '100%', 
            height: 400, 
            mb: 4, 
            borderRadius: 4, 
            overflow: 'hidden',
            boxShadow: 3
          }}
        >
          <img 
            src={hotel.imageUrl || "https://images.unsplash.com/photo-1542314831-c6a4d27d66f6?auto=format&fit=crop&w=1200&q=80"} 
            alt={hotel.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
        </Box>
        <Typography variant="h3" fontWeight="bold" gutterBottom>{hotel.name}</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary', mb: 2 }}>
          <LocationOnIcon sx={{ mr: 1 }} />
          <Typography variant="h6">{hotel.location}</Typography>
        </Box>
        <Typography variant="body1" paragraph>{hotel.description}</Typography>
        
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
          {amenities.map((item, idx) => (
            <Chip key={idx} icon={<CheckCircleIcon />} label={item} variant="outlined" color="primary" />
          ))}
        </Box>
      </Box>

      <Divider sx={{ mb: 4 }} />
      
      <Typography variant="h4" fontWeight="bold" gutterBottom>Available Rooms</Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 3 }}>
        *Standard Hotel Policy: Check-in begins at 02:00 PM. Check-out is strictly by 11:00 AM.
      </Typography>
      {(!checkIn || !checkOut) && (
         <Alert severity="info" sx={{ mb: 4 }}>
           You are viewing all rooms. To see accurate availability and book, please specify check-in and check-out dates.
         </Alert>
      )}

      <Grid container spacing={3}>
        {rooms.map((room) => {
          const roomAmenities = room.amenities ? JSON.parse(room.amenities) : [];
          return (
            <Grid item xs={12} md={6} key={room.id}>
              <Card sx={{ p: 2 }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="h5" fontWeight={600} color="primary">
                      {room.roomType} Room
                    </Typography>
                    <Typography variant="h6" fontWeight="bold">
                      ₹{room.pricePerNight}<Typography component="span" variant="body2" color="text.secondary">/night</Typography>
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Max Occupancy: {room.maxOccupancy} Persons
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', my: 2 }}>
                    {roomAmenities.map((item, idx) => (
                      <Chip key={idx} label={item} size="small" />
                    ))}
                  </Box>
                  <Button 
                    variant="contained" 
                    color="primary" 
                    fullWidth 
                    sx={{ mt: 2 }}
                    onClick={() => handleBookRoom(room.id)}
                    disabled={!checkIn || !checkOut} // Disable if dates are not selected
                  >
                    Select & Book
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
        {rooms.length === 0 && (
          <Typography variant="subtitle1" sx={{ ml: 3, mt: 2 }}>No rooms available for the selected dates.</Typography>
        )}
      </Grid>
    </Container>
  );
};

export default HotelDetailsPage;
