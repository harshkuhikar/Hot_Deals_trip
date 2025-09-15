export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

export interface Hotel {
  id: number;
  name: string;
  location: string;
  rating: number;
  price: string;
  originalPrice?: string;
  images: string[];
  amenities: string[];
  description: string;
  address: string;
  facilities: string[];
  roomTypes: RoomType[];
}

export interface RoomType {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  amenities: string[];
  description: string;
  maxGuests: number;
  bedType: string;
  size: string;
}

export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  originalPrice?: number;
  stops: number;
  aircraft: string;
  class: string;
}

export interface FlightSearchParams {
  from: string;
  to: string;
  departure: string;
  return?: string;
  travelers: number;
  class: string;
  tripType: 'oneway' | 'roundtrip';
}

export interface BookingData {
  hotelId: number;
  hotelName: string;
  roomId?: number;
  roomName?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  totalPrice: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}