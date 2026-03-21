import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Container, Typography, Paper, Box, Button, Divider } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

const BookingConfirmationPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;

  const formatDateTime = (isoString) => {
    if (!isoString) return '';
    return new Date(isoString).toLocaleString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  if (!booking) {
    return (
      <Container sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h5">No booking data found.</Typography>
        <Button variant="contained" sx={{ mt: 3 }} onClick={() => navigate('/')}>Return Home</Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 4, textAlign: 'center' }}>
        <CheckCircleOutlineIcon color="success" sx={{ fontSize: 80, mb: 2 }} />
        <Typography variant="h4" fontWeight="bold" gutterBottom color="success.main">
          Booking Confirmed!
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Your reservation has been successfully placed. You will receive an email confirmation shortly (simulated).
        </Typography>

        <Box sx={{ my: 4, p: 3, bgcolor: '#f8fafc', borderRadius: 2, textAlign: 'left' }}>
          <Typography variant="subtitle2" color="text.secondary" textTransform="uppercase">Reservation Number</Typography>
          <Typography variant="h5" fontWeight="bold" gutterBottom>{booking.reservationNumber}</Typography>
          
          <Divider sx={{ my: 2 }} />
          
          <Typography variant="subtitle2" color="text.secondary">Hotel</Typography>
          <Typography variant="body1" fontWeight={500} gutterBottom>{booking.hotelName}</Typography>
          
          <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 1 }}>Room Type</Typography>
          <Typography variant="body1" fontWeight={500} gutterBottom>{booking.roomType}</Typography>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
            <Box>
              <Typography variant="subtitle2" color="text.secondary">Check-In</Typography>
              <Typography variant="body1" fontWeight={500}>{formatDateTime(booking.checkInDate)}</Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" color="text.secondary">Check-Out</Typography>
              <Typography variant="body1" fontWeight={500}>{formatDateTime(booking.checkOutDate)}</Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Total Amount</Typography>
            <Typography variant="h5" fontWeight="bold" color="primary">₹{booking.totalPrice}</Typography>
          </Box>
        </Box>

        <Button variant="contained" fullWidth size="large" onClick={() => navigate('/my-bookings')}>
          View My Bookings
        </Button>
      </Paper>
    </Container>
  );
};

export default BookingConfirmationPage;
