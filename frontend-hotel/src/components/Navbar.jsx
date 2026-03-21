import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton, useTheme } from '@mui/material';
import HotelIcon from '@mui/icons-material/Hotel';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AppBar position="sticky" sx={{ background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)', color: theme.palette.text.primary, boxShadow: 1 }}>
      <Toolbar>
        <IconButton edge="start" color="primary" sx={{ mr: 1 }} onClick={() => navigate('/')}>
          <HotelIcon fontSize="large" />
        </IconButton>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700, cursor: 'pointer', color: theme.palette.primary.main }} onClick={() => navigate('/')}>
          LuxeStay
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {user ? (
            <>
              {user.role === 'ROLE_ADMIN' && (
                <Button color={location.pathname.startsWith('/admin') ? "primary" : "inherit"} onClick={() => navigate('/admin')}>
                  Admin Dashboard
                </Button>
              )}
              {user.role !== 'ROLE_ADMIN' && (
                <Button color={location.pathname === '/my-bookings' ? "primary" : "inherit"} onClick={() => navigate('/my-bookings')}>
                  My Bookings
                </Button>
              )}
              
              <Typography variant="body2" sx={{ fontWeight: 600, ml: 2, mr: 1 }}>
                Hi, {user.username}
              </Typography>
              <Button variant="outlined" color="primary" onClick={handleLogout} size="small">
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" onClick={() => navigate('/login')}>Login</Button>
              <Button variant="contained" color="primary" disableElevation onClick={() => navigate('/signup')}>Sign Up</Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
