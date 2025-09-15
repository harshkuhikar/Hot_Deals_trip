import axios from 'axios';

const API_BASE_URL = '/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  register: (name: string, email: string, password: string, phone?: string) =>
    api.post('/auth/register', { name, email, password, phone }),
  
  getProfile: () => api.get('/auth/me'),
  
  updateProfile: (data: any) => api.put('/auth/profile', data),
};

// Hotels API
export const hotelsAPI = {
  getHotels: (params?: any) => api.get('/hotels', { params }),
  
  getFeaturedHotels: () => api.get('/hotels/featured'),
  
  getHotelById: (id: string) => api.get(`/hotels/${id}`),
  
  searchHotels: (query: string) => api.get(`/hotels/search/${query}`),
};

// Flights API
export const flightsAPI = {
  searchFlights: (params: any) => api.get('/flights/search', { params }),
  
  getFlightDeals: () => api.get('/flights/deals'),
  
  getFlightById: (id: string) => api.get(`/flights/${id}`),
};

// Bookings API
export const bookingsAPI = {
  createBooking: (data: any) => api.post('/bookings', data),
  
  getMyBookings: () => api.get('/bookings/my-bookings'),
  
  getBookingById: (id: string) => api.get(`/bookings/${id}`),
  
  updateBookingStatus: (id: string, status: string) =>
    api.patch(`/bookings/${id}/status`, { status }),
  
  cancelBooking: (id: string, reason: string) =>
    api.patch(`/bookings/${id}/cancel`, { reason }),
};

export default api;