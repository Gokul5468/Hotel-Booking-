import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Grid, Card, CardMedia, CardContent, Button, Box, CircularProgress, Alert } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { hotelService } from '../services/api';

const HotelListPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const city = searchParams.get('city');
  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');

  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true);
      try {
        const res = await hotelService.searchHotels(city, checkIn, checkOut, null, null);
        setHotels(res.data);
      } catch (err) {
        setError('Failed to fetch hotels. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, [city, checkIn, checkOut]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;

  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Available Hotels
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>
        {hotels.length} properties found {city && `in ${city}`}
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 4 }}>{error}</Alert>}

      <Grid container spacing={4}>
        {hotels.map((hotel) => (
          <Grid item xs={12} sm={6} md={4} key={hotel.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: '0.3s', '&:hover': { transform: 'translateY(-5px)', boxShadow: 6 } }}>
              <CardMedia
                component="img"
                height="200"
                image={hotel.imageUrl || "https://images.unsplash.com/photo-1542314831-c6a4d27d66f6?auto=format&fit=crop&w=800&q=80"}
                alt={hotel.name}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                  <Typography gutterBottom variant="h6" component="h2" fontWeight={600}>
                    {hotel.name}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', color: 'primary.main' }}>
                    <StarIcon fontSize="small" />
                    <Typography variant="body2" sx={{ ml: 0.5, fontWeight: 'bold' }}>
                      {hotel.rating}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary', mb: 2 }}>
                  <LocationOnIcon fontSize="small" sx={{ mr: 0.5 }} />
                  <Typography variant="body2">{hotel.city}{hotel.state && `, ${hotel.state}`}</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {hotel.description}
                </Typography>
              </CardContent>
              <Box sx={{ p: 2, pt: 0 }}>
                <Button 
                  fullWidth 
                  variant="outlined" 
                  onClick={() => navigate(`/hotels/${hotel.id}?checkIn=${checkIn || ''}&checkOut=${checkOut || ''}`)}
                >
                  View Details & Rooms
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
      {hotels.length === 0 && !error && (
        <Typography variant="h6" color="text.secondary" textAlign="center" sx={{ mt: 8 }}>
          No hotels match your search criteria.
        </Typography>
      )}
    </Container>
  );
};

export default HotelListPage;
