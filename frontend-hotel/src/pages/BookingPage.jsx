import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const BookingPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const hotels = [
    {
      id: 1,
      name: "Luxe Ocean Resort",
      location: "Maldives",
      price: "$450/night",
      rating: "4.9 ⭐",
      img: "/hotel1.png"
    },
    {
      id: 2,
      name: "Sapphire Skyline",
      location: "Dubai",
      price: "$320/night",
      rating: "4.8 ⭐",
      img: "https://images.unsplash.com/photo-1542314831-c6a4d27d66f6?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "Emerald Palace",
      location: "Bali",
      price: "$280/night",
      rating: "4.7 ⭐",
      img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="booking-page">
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2.5rem', color: 'var(--text-dark)' }}>Available Hotels</h2>
        <p style={{ color: 'var(--text-light)', marginTop: '0.5rem' }}>Select a hotel below to proceed with your booking.</p>
      </div>

      <div className="hotels-grid">
        {hotels.map((hotel, idx) => (
          <div className="hotel-card" key={hotel.id} style={{ animation: `fadeIn 0.5s ease backwards ${idx * 0.1}s` }}>
            <img src={hotel.img} alt={hotel.name} className="hotel-img" />
            <div className="hotel-info">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>{hotel.name}</h3>
                <span style={{ fontWeight: 600, color: 'var(--primary-color)' }}>{hotel.price}</span>
              </div>
              <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>{hotel.location} • {hotel.rating}</p>
              <button 
                className="btn btn-primary" 
                style={{ width: '100%' }}
                onClick={() => alert(`Booking functionality for ${hotel.name} coming soon!`)}
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingPage;
