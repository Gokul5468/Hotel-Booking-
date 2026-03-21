import React, { useState } from 'react';
import { Box, Typography, Button, Container, Grid, TextField, Paper, Autocomplete } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import { cities } from '../utils/cities';

const HomePage = () => {
  const navigate = useNavigate();
  const [city, setCity] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    let query = `/hotels?`;
    if (city) query += `city=${encodeURIComponent(city)}&`;
    if (checkIn) query += `checkIn=${checkIn}&`;
    if (checkOut) query += `checkOut=${checkOut}`;
    navigate(query);
  };

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #f0f4ff, #e0e7ff)' }}>
      <Container maxWidth="lg" sx={{ pt: { xs: 8, md: 15 }, pb: 8 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={7}>
            <Typography variant="h2" component="h1" fontWeight={800} gutterBottom sx={{ background: 'linear-gradient(90deg, #1e293b, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Experience True Luxury
            </Typography>
            <Typography variant="h6" color="text.secondary" paragraph sx={{ mb: 4, maxWidth: 600 }}>
              Discover handpicked destinations, exceptional comfort, and unforgettable memories at LuxeStay. Your dream vacation starts right here.
            </Typography>
          </Grid>

          <Grid item xs={12} md={5}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 4, bgcolor: 'background.paper' }}>
              <Typography variant="h5" fontWeight={600} mb={3} textAlign="center">
                Search Your Stay
              </Typography>
              <form onSubmit={handleSearch}>
                <Autocomplete
                  fullWidth
                  options={cities}
                  value={city}
                  onChange={(event, newValue) => {
                    setCity(newValue || '');
                  }}
                  renderInput={(params) => (
                    <TextField {...params} label="Select Indian Destination" sx={{ mb: 2 }} />
                  )}
                />
                <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                  <TextField
                    fullWidth
                    label="Check-in"
                    type="datetime-local"
                    InputLabelProps={{ shrink: true }}
                    inputProps={{ min: new Date().toISOString().slice(0, 16) }}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                  />
                  <TextField
                    fullWidth
                    label="Check-out"
                    type="datetime-local"
                    InputLabelProps={{ shrink: true }}
                    inputProps={{ min: checkIn || new Date().toISOString().slice(0, 16) }}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                  />
                </Box>
                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  size="large"
                  type="submit"
                  startIcon={<SearchIcon />}
                  sx={{ py: 1.5 }}
                >
                  Explore Hotels
                </Button>
              </form>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HomePage;
