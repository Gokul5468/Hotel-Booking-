import React, { useEffect, useState } from 'react';
import { Container, Typography, Paper, Grid, Box, Chip, CircularProgress, Button } from '@mui/material';
import { bookingService } from '../services/api';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';

const MyBookingsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const formatDateTime = (isoString) => {
    if (!isoString) return '';
    return new Date(isoString).toLocaleString('en-US', { 
      month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' 
    });
  };

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        if (user?.id) {
          const res = await bookingService.getUserBookings(user.id);
          setBookings(res.data);
        }
      } catch (err) {
        console.error("Failed to fetch bookings");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [user]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;

  const getStatusColor = (status) => {
    switch(status) {
      case 'CONFIRMED': return 'success';
      case 'CHECKED_IN': return 'info';
      case 'COMPLETED': return 'primary';
      case 'CANCELLED': return 'error';
      case 'PENDING': return 'warning';
      default: return 'default';
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        My Bookings
      </Typography>
      
      {bookings.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center', mt: 4 }}>
          <Typography variant="h6" color="text.secondary">You have no bookings yet.</Typography>
        </Paper>
      ) : (
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {bookings.map((booking) => (
            <Grid item xs={12} key={booking.id}>
              <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box>
                    <Typography variant="h6" fontWeight="bold">{booking.hotelName}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Reservation: #{booking.reservationNumber}
                    </Typography>
                  </Box>
                  <Chip 
                    label={booking.status} 
                    color={getStatusColor(booking.status)} 
                    variant={booking.status === 'CANCELLED' ? 'outlined' : 'filled'}
                    size="small"
                  />
                </Box>
                
                <Grid container spacing={2}>
                  <Grid item xs={6} sm={3}>
                    <Typography variant="caption" color="text.secondary" display="block">Room Type</Typography>
                    <Typography variant="body2" fontWeight={500}>{booking.roomType}</Typography>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Typography variant="caption" color="text.secondary" display="block">Check In</Typography>
                    <Typography variant="body2" fontWeight={500}>{formatDateTime(booking.checkInDate)}</Typography>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Typography variant="caption" color="text.secondary" display="block">Check Out</Typography>
                    <Typography variant="body2" fontWeight={500}>{formatDateTime(booking.checkOutDate)}</Typography>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Typography variant="caption" color="text.secondary" display="block">Total Price</Typography>
                    <Typography variant="body1" fontWeight="bold" color="primary">₹{booking.totalPrice}</Typography>
                  </Grid>
                </Grid>
                
                {booking.status === 'CONFIRMED' && (
                  <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                    <Button 
                      variant="outlined" 
                      color="error" 
                      size="small"
                      onClick={() => alert("Cancellation functionality coming soon or accessible via customer support!")}
                    >
                      Cancel Booking
                    </Button>
                  </Box>
                )}
                {booking.status === 'COMPLETED' && (
                  <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                    <Button 
                      variant="contained" 
                      color="primary" 
                      size="small"
                      onClick={() => navigate(`/hotels/${booking.hotelId}`)}
                    >
                      Rebook This Hotel
                    </Button>
                  </Box>
                )}
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default MyBookingsPage;
