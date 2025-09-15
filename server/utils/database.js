const fs = require('fs');
const path = require('path');

class LocalDatabase {
  constructor() {
    this.dbPath = path.join(__dirname, '../database');
    this.ensureDirectoryExists();
  }

  ensureDirectoryExists() {
    if (!fs.existsSync(this.dbPath)) {
      fs.mkdirSync(this.dbPath, { recursive: true });
    }
  }

  readFile(filename) {
    try {
      const filePath = path.join(this.dbPath, filename);
      if (!fs.existsSync(filePath)) {
        return [];
      }
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error(`Error reading ${filename}:`, error);
      return [];
    }
  }

  writeFile(filename, data) {
    try {
      const filePath = path.join(this.dbPath, filename);
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
      return true;
    } catch (error) {
      console.error(`Error writing ${filename}:`, error);
      return false;
    }
  }

  // Users
  getUsers() {
    return this.readFile('users.json');
  }

  getUserByEmail(email) {
    const users = this.getUsers();
    return users.find(user => user.email === email);
  }

  getUserById(id) {
    const users = this.getUsers();
    return users.find(user => user.id === id);
  }

  createUser(userData) {
    const users = this.getUsers();
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    this.writeFile('users.json', users);
    return newUser;
  }

  // Hotels
  getHotels() {
    return this.readFile('hotels.json');
  }

  getHotelById(id) {
    const hotels = this.getHotels();
    return hotels.find(hotel => hotel.id === parseInt(id));
  }

  searchHotels(query) {
    const hotels = this.getHotels();
    return hotels.filter(hotel => 
      hotel.name.toLowerCase().includes(query.toLowerCase()) ||
      hotel.city.toLowerCase().includes(query.toLowerCase()) ||
      hotel.location.toLowerCase().includes(query.toLowerCase())
    );
  }

  // Flights
  getFlights() {
    return this.readFile('flights.json');
  }

  getFlightById(id) {
    const flights = this.getFlights();
    return flights.find(flight => flight.id === id);
  }

  searchFlights(params) {
    const flights = this.getFlights();
    const { from, to } = params;
    
    return flights.filter(flight => {
      const matchFrom = !from || flight.departure.city.toLowerCase().includes(from.toLowerCase());
      const matchTo = !to || flight.arrival.city.toLowerCase().includes(to.toLowerCase());
      return matchFrom && matchTo;
    });
  }

  // Bookings
  getBookings() {
    return this.readFile('bookings.json');
  }

  getUserBookings(userId) {
    const bookings = this.getBookings();
    return bookings.filter(booking => booking.userId === userId);
  }

  createBooking(bookingData) {
    const bookings = this.getBookings();
    const newBooking = {
      id: Date.now().toString(),
      ...bookingData,
      createdAt: new Date().toISOString(),
      status: 'confirmed'
    };
    bookings.push(newBooking);
    this.writeFile('bookings.json', bookings);
    return newBooking;
  }
}

module.exports = new LocalDatabase();