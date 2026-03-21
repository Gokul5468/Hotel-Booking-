import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { ArrowRight } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showToast, setShowToast] = useState(false);

  const handleBookingClick = () => {
    console.log("Booking button clicked");
    if (user) {
      navigate('/booking');
    } else {
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
        navigate('/login');
      }, 3000);
    }
  };

  return (
    <div className="hero">
      {showToast && (
        <div className="toast-msg">
          Please login or register to continue booking
        </div>
      )}
      <div style={{ animation: 'fadeIn 0.8s ease-out' }}>
        <h1>Experience True Luxury</h1>
        <p>
          Discover handpicked destinations, exceptional comfort, and unforgettable memories at LuxeStay. Your dream vacation starts right here.
        </p>
        <button className="btn btn-primary" onClick={handleBookingClick} style={{ padding: '1rem 2rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', margin: '0 auto' }}>
          Explore Hotels & Book Now <ArrowRight size={20} />
        </button>
      </div>
      
      {/* Decorative floating shapes to make it modern */}
      <div style={{ position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, rgba(255,255,255,0) 70%)', zIndex: -1 }}></div>
      <div style={{ position: 'absolute', bottom: '10%', right: '15%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(16,185,129,0.05) 0%, rgba(255,255,255,0) 70%)', zIndex: -1 }}></div>
    </div>
  );
};

export default LandingPage;
