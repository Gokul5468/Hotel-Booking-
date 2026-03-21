import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper, Tabs, Tab, Box, Button, Table, TableBody, TableCell, TableHead, TableRow, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Select, MenuItem, InputLabel, FormControl, Chip, Autocomplete } from '@mui/material';
import { adminService, hotelService } from '../../services/api';
import { cities } from '../../utils/cities';

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const AdminDashboardPage = () => {
  const [tabIndex, setTabIndex] = useState(0);
  
  // Data State
  const [hotels, setHotels] = useState([]);
  const [bookings, setBookings] = useState([]);
  
  // Dialog State
  const [openHotelDialog, setOpenHotelDialog] = useState(false);
  const [newHotel, setNewHotel] = useState({ name: '', city: '', state: '', address: '', pincode: '', rating: 5, description: '', imageUrl: '', amenities: '["Free WiFi", "Pool"]' });
  
  const [openRoomDialog, setOpenRoomDialog] = useState(false);
  const [selectedHotelForRoom, setSelectedHotelForRoom] = useState('');
  const [newRoom, setNewRoom] = useState({ roomType: 'STANDARD', pricePerNight: 100, totalRooms: 10, maxOccupancy: 2, amenities: '["TV", "Air Conditioning"]' });

  const formatDateTime = (isoString) => {
    if (!isoString) return '';
    return new Date(isoString).toLocaleString('en-US', { 
      month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' 
    });
  };

  useEffect(() => {
    fetchHotels();
    fetchBookings();
  }, []);

  const fetchHotels = async () => {
    try {
      const res = await adminService.getAllHotels();
      setHotels(res.data);
    } catch (e) { console.error("Error fetching hotels", e); }
  };

  const fetchBookings = async () => {
    try {
      const res = await adminService.getAllBookings();
      setBookings(res.data);
    } catch (e) { console.error("Error fetching bookings", e); }
  };

  const handleAddHotel = async () => {
    try {
      await adminService.addHotel(newHotel);
      setOpenHotelDialog(false);
      fetchHotels();
    } catch (e) { alert("Failed to add hotel"); }
  };

  const handleAddRoom = async () => {
    try {
      await adminService.addRoom(selectedHotelForRoom, newRoom);
      setOpenRoomDialog(false);
      alert("Room added successfully!");
    } catch (e) { alert("Failed to add room"); }
  };

  const handleCancelBooking = async (id) => {
    try {
      await adminService.cancelBooking(id);
      fetchBookings();
    } catch (e) { alert("Failed to cancel booking"); }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>Admin Dashboard</Typography>
      
      <Paper sx={{ width: '100%', mb: 2 }}>
        <Tabs value={tabIndex} onChange={(e, newValue) => setTabIndex(newValue)} indicatorColor="primary" textColor="primary">
          <Tab label="Hotels & Rooms" />
          <Tab label="All Bookings" />
        </Tabs>

        {/* HOTELS & ROOMS TAB */}
        <TabPanel value={tabIndex} index={0}>
          <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
            <Button variant="contained" onClick={() => setOpenHotelDialog(true)}>+ Add New Hotel</Button>
            <Button variant="outlined" onClick={() => setOpenRoomDialog(true)}>+ Add Room to Hotel</Button>
          </Box>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>City</TableCell>
                <TableCell>Rating</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {hotels.map(h => (
                <TableRow key={h.id}>
                  <TableCell>{h.id}</TableCell>
                  <TableCell>{h.name}</TableCell>
                  <TableCell>{h.city}</TableCell>
                  <TableCell>{h.rating}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabPanel>

        {/* BOOKINGS TAB */}
        <TabPanel value={tabIndex} index={1}>
          <Typography variant="h6" gutterBottom>System Bookings Overview</Typography>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Res #</TableCell>
                <TableCell>Hotel</TableCell>
                <TableCell>Room Type</TableCell>
                <TableCell>Dates</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {bookings.map(b => (
                <TableRow key={b.id}>
                  <TableCell>{b.reservationNumber}</TableCell>
                  <TableCell>{b.hotelName}</TableCell>
                  <TableCell>{b.roomType}</TableCell>
                  <TableCell>{formatDateTime(b.checkInDate)} to {formatDateTime(b.checkOutDate)}</TableCell>
                  <TableCell>
                    <Chip label={b.status} color={b.status==='CONFIRMED'?'success':b.status==='CANCELLED'?'error':'default'} size="small"/>
                  </TableCell>
                  <TableCell>
                    {b.status === 'CONFIRMED' && (
                      <Button size="small" color="error" variant="outlined" onClick={() => handleCancelBooking(b.id)}>Cancel</Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabPanel>
      </Paper>

      {/* DIALOGS */}
      <Dialog open={openHotelDialog} onClose={() => setOpenHotelDialog(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add New Hotel</DialogTitle>
        <DialogContent>
          <TextField fullWidth margin="dense" label="Hotel Name" value={newHotel.name} onChange={e => setNewHotel({...newHotel, name: e.target.value})} />
          <Autocomplete
            fullWidth
            options={cities}
            value={newHotel.city || null}
            onChange={(e, val) => setNewHotel({...newHotel, city: val || ''})}
            renderInput={(params) => <TextField {...params} margin="dense" label="City" />}
          />
          <TextField fullWidth margin="dense" label="State" value={newHotel.state} onChange={e => setNewHotel({...newHotel, state: e.target.value})} />
          <TextField fullWidth margin="dense" label="Address / Local Area" value={newHotel.address} onChange={e => setNewHotel({...newHotel, address: e.target.value})} />
          <TextField fullWidth margin="dense" label="Pincode" value={newHotel.pincode} onChange={e => setNewHotel({...newHotel, pincode: e.target.value})} />
          <TextField fullWidth margin="dense" label="Rating (1-5)" type="number" value={newHotel.rating} onChange={e => setNewHotel({...newHotel, rating: e.target.value})} />
          <TextField fullWidth margin="dense" label="Image URL" placeholder="https://" value={newHotel.imageUrl} onChange={e => setNewHotel({...newHotel, imageUrl: e.target.value})} />
          <TextField fullWidth margin="dense" label="Description" multiline rows={3} value={newHotel.description} onChange={e => setNewHotel({...newHotel, description: e.target.value})} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenHotelDialog(false)}>Cancel</Button>
          <Button onClick={handleAddHotel} variant="contained">Save Hotel</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openRoomDialog} onClose={() => setOpenRoomDialog(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add Room to Hotel</DialogTitle>
        <DialogContent>
          <FormControl fullWidth margin="dense">
            <InputLabel>Select Hotel</InputLabel>
            <Select value={selectedHotelForRoom} label="Select Hotel" onChange={e => setSelectedHotelForRoom(e.target.value)}>
              {hotels.map(h => <MenuItem key={h.id} value={h.id}>{h.name}</MenuItem>)}
            </Select>
          </FormControl>
          <FormControl fullWidth margin="dense">
            <InputLabel>Room Type</InputLabel>
            <Select value={newRoom.roomType} label="Room Type" onChange={e => setNewRoom({...newRoom, roomType: e.target.value})}>
              <MenuItem value="STANDARD">Standard</MenuItem>
              <MenuItem value="DELUXE">Deluxe</MenuItem>
              <MenuItem value="SUITE">Suite</MenuItem>
            </Select>
          </FormControl>
          <TextField fullWidth margin="dense" label="Price per Night (₹)" type="number" value={newRoom.pricePerNight} onChange={e => setNewRoom({...newRoom, pricePerNight: e.target.value})} />
          <TextField fullWidth margin="dense" label="Total Rooms" type="number" value={newRoom.totalRooms} onChange={e => setNewRoom({...newRoom, totalRooms: e.target.value})} />
          <TextField fullWidth margin="dense" label="Max Occupancy" type="number" value={newRoom.maxOccupancy} onChange={e => setNewRoom({...newRoom, maxOccupancy: e.target.value})} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenRoomDialog(false)}>Cancel</Button>
          <Button onClick={handleAddRoom} variant="contained" disabled={!selectedHotelForRoom}>Save Room</Button>
        </DialogActions>
      </Dialog>

    </Container>
  );
};

export default AdminDashboardPage;
