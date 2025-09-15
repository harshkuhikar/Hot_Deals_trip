const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./utils/database');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// JWT Secret
const JWT_SECRET = 'hotdealstrip-secret-key-2025';

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Auth Routes
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check for demo credentials
    if (email === 'demo@hotdealstrip.com' && password === 'demo123') {
      const token = jwt.sign({ userId: 'demo-user' }, JWT_SECRET, { expiresIn: '7d' });
      return res.json({
        message: 'Login successful',
        token,
        user: {
          id: 'demo-user',
          name: 'Demo User',
          email: 'demo@hotdealstrip.com',
          phone: '+91 9876543210'
        }
      });
    }

    const user = db.getUserByEmail(email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
    
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    const existingUser = db.getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = db.createUser({
      name,
      email,
      password: hashedPassword,
      phone
    });

    const token = jwt.sign({ userId: newUser.id }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Hotel Routes
app.get('/api/hotels', (req, res) => {
  try {
    const { city, minPrice, maxPrice, rating } = req.query;
    let hotels = db.getHotels();

    if (city) {
      hotels = hotels.filter(hotel => 
        hotel.city.toLowerCase().includes(city.toLowerCase())
      );
    }

    if (minPrice) {
      hotels = hotels.filter(hotel => hotel.price >= parseInt(minPrice));
    }

    if (maxPrice) {
      hotels = hotels.filter(hotel => hotel.price <= parseInt(maxPrice));
    }

    if (rating) {
      hotels = hotels.filter(hotel => hotel.rating >= parseFloat(rating));
    }

    res.json({
      hotels,
      total: hotels.length
    });
  } catch (error) {
    console.error('Get hotels error:', error);
    res.status(500).json({ message: 'Server error while fetching hotels' });
  }
});

app.get('/api/hotels/featured', (req, res) => {
  try {
    const hotels = db.getHotels().filter(hotel => hotel.featured);
    res.json(hotels);
  } catch (error) {
    console.error('Get featured hotels error:', error);
    res.status(500).json({ message: 'Server error while fetching featured hotels' });
  }
});

app.get('/api/hotels/:id', (req, res) => {
  try {
    const hotel = db.getHotelById(req.params.id);
    if (!hotel) {
      return res.status(404).json({ message: 'Hotel not found' });
    }
    res.json(hotel);
  } catch (error) {
    console.error('Get hotel error:', error);
    res.status(500).json({ message: 'Server error while fetching hotel' });
  }
});

// Flight Routes
app.get('/api/flights/search', (req, res) => {
  try {
    const { from, to, departureDate, travelers = 1, class: flightClass = 'economy' } = req.query;
    
    console.log('Flight search params:', { from, to, departureDate, travelers, flightClass });
    
    let flights = db.searchFlights({ from, to });
    
    // Format flights for response
    const formattedFlights = flights.map(flight => ({
      id: flight.id,
      airline: flight.airline,
      flightNumber: flight.flightNumber,
      aircraft: flight.aircraft,
      from: flight.departure.city,
      to: flight.arrival.city,
      departure: flight.departure.time,
      arrival: flight.arrival.time,
      duration: flight.duration,
      stops: flight.stops,
      price: flight.price,
      originalPrice: flight.originalPrice,
      class: flight.class
    }));

    console.log(`Found ${formattedFlights.length} flights`);

    res.json({
      flights: formattedFlights,
      searchParams: { from, to, departureDate, travelers, class: flightClass }
    });
  } catch (error) {
    console.error('Flight search error:', error);
    res.status(500).json({ message: 'Server error during flight search' });
  }
});

app.get('/api/flights/deals', (req, res) => {
  try {
    const flights = db.getFlights();
    const deals = flights
      .filter(flight => flight.originalPrice && flight.originalPrice > flight.price)
      .map(flight => ({
        id: flight.id,
        airline: flight.airline,
        flightNumber: flight.flightNumber,
        from: flight.departure.city,
        to: flight.arrival.city,
        duration: flight.duration,
        price: flight.price,
        originalPrice: flight.originalPrice,
        discount: Math.round(((flight.originalPrice - flight.price) / flight.originalPrice) * 100)
      }))
      .sort((a, b) => b.discount - a.discount)
      .slice(0, 8);

    res.json(deals);
  } catch (error) {
    console.error('Get flight deals error:', error);
    res.status(500).json({ message: 'Server error while fetching flight deals' });
  }
});

// Booking Routes
app.post('/api/bookings', authenticateToken, (req, res) => {
  try {
    const bookingData = {
      ...req.body,
      userId: req.user.userId
    };

    const booking = db.createBooking(bookingData);
    res.status(201).json({
      message: 'Booking created successfully',
      booking
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Server error during booking creation' });
  }
});

app.get('/api/bookings/my-bookings', authenticateToken, (req, res) => {
  try {
    const bookings = db.getUserBookings(req.user.userId);
    res.json(bookings);
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ message: 'Server error while fetching bookings' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running successfully with local database!' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Using local JSON database`);
  console.log(`🔗 API available at http://localhost:${PORT}/api`);
});