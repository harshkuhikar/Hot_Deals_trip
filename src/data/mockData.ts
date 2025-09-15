import { Hotel, Flight, RoomType } from '../types';

export const mockHotels: Hotel[] = [
  {
    id: 1,
    name: 'Fabexpress Premium Room I',
    location: 'H No. 31 32 Begampur Park, New Delhi',
    rating: 4.2,
    price: '₹1,324',
    originalPrice: '₹2,000',
    images: [
      'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/237272/pexels-photo-237272.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    amenities: ['Breakfast available (surcharge)', 'WiFi', 'AC', 'TV'],
    description: 'Attractively located in the South Delhi district of New Delhi, FabExpress Premium Room I is situated 3.2 km from Qutub Minar, 4.1 km from Garden of Five Senses and 6.8 km from Red Fort.',
    address: 'H No. 31 32 Begampur Park, New Delhi, Delhi 110016',
    facilities: ['Free WiFi', 'Air Conditioning', '24-hour front desk', 'Room service', 'Laundry service'],
    roomTypes: [
      {
        id: 1,
        name: 'Premium Room',
        price: 1324,
        originalPrice: 2000,
        images: [
          'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800',
          'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        amenities: ['King Bed', 'AC', 'WiFi', 'TV', 'Mini Fridge'],
        description: 'Spacious premium room with modern amenities and city view.',
        maxGuests: 2,
        bedType: 'King Bed',
        size: '25 sqm'
      },
      {
        id: 2,
        name: 'Deluxe Room',
        price: 1800,
        originalPrice: 2500,
        images: [
          'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
          'https://images.pexels.com/photos/237272/pexels-photo-237272.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        amenities: ['Queen Bed', 'AC', 'WiFi', 'TV', 'Mini Fridge', 'Balcony'],
        description: 'Luxurious deluxe room with balcony and premium amenities.',
        maxGuests: 3,
        bedType: 'Queen Bed',
        size: '30 sqm'
      }
    ]
  },
  {
    id: 2,
    name: 'Hotel Kishore Da Inn',
    location: 'A 28/1, A Block Street 1, Road No. 1 Mahipalpur, New Delhi',
    rating: 3.8,
    price: '₹1,321',
    originalPrice: '₹1,800',
    images: [
      'https://images.pexels.com/photos/237272/pexels-photo-237272.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    amenities: ['Free self parking', 'Breakfast available (surcharge)', 'Free WiFi'],
    description: 'Located in New Delhi (Mahipalpur), Airport T Palace is within a 15-minute drive of DLF Cyber City and Ambience Mall.',
    address: 'A 28/1, A Block Street 1, Road No. 1 Mahipalpur, New Delhi 110037',
    facilities: ['Free parking', 'Free WiFi', '24-hour reception', 'Airport shuttle', 'Restaurant'],
    roomTypes: [
      {
        id: 3,
        name: 'Standard Room',
        price: 1321,
        originalPrice: 1800,
        images: [
          'https://images.pexels.com/photos/237272/pexels-photo-237272.jpeg?auto=compress&cs=tinysrgb&w=800',
          'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        amenities: ['Double Bed', 'AC', 'WiFi', 'TV'],
        description: 'Comfortable standard room with essential amenities.',
        maxGuests: 2,
        bedType: 'Double Bed',
        size: '20 sqm'
      },
      {
        id: 4,
        name: 'Executive Room',
        price: 1800,
        originalPrice: 2200,
        images: [
          'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800',
          'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        amenities: ['King Bed', 'AC', 'WiFi', 'TV', 'Work Desk', 'Mini Bar'],
        description: 'Executive room with business amenities and city view.',
        maxGuests: 2,
        bedType: 'King Bed',
        size: '28 sqm'
      }
    ]
  },
  {
    id: 3,
    name: 'Taj Palace Mumbai',
    location: 'Apollo Bunder, Mumbai, Maharashtra',
    rating: 4.8,
    price: '₹8,999',
    originalPrice: '₹12,999',
    images: [
      'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/237272/pexels-photo-237272.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    amenities: ['Pool', 'Spa', 'Restaurant', 'Gym', 'WiFi'],
    description: 'Luxury heritage hotel overlooking the Arabian Sea with world-class amenities and service.',
    address: 'Apollo Bunder, Mumbai, Maharashtra 400001',
    facilities: ['Swimming Pool', 'Spa & Wellness', 'Multiple Restaurants', 'Fitness Center', 'Business Center'],
    roomTypes: [
      {
        id: 5,
        name: 'Sea View Room',
        price: 8999,
        originalPrice: 12999,
        images: [
          'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800',
          'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        amenities: ['King Bed', 'Sea View', 'AC', 'WiFi', 'Mini Bar', 'Balcony'],
        description: 'Elegant room with stunning Arabian Sea views and luxury amenities.',
        maxGuests: 2,
        bedType: 'King Bed',
        size: '40 sqm'
      },
      {
        id: 6,
        name: 'Presidential Suite',
        price: 25000,
        originalPrice: 35000,
        images: [
          'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
          'https://images.pexels.com/photos/237272/pexels-photo-237272.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        amenities: ['King Bed', 'Living Room', 'Sea View', 'Butler Service', 'Private Terrace'],
        description: 'Luxurious presidential suite with panoramic sea views and premium services.',
        maxGuests: 4,
        bedType: 'King Bed + Sofa Bed',
        size: '120 sqm'
      }
    ]
  }
];

export const mockFlights: Flight[] = [
  {
    id: 'AI101',
    airline: 'Air India',
    flightNumber: 'AI 101',
    from: 'Mumbai',
    to: 'Delhi',
    departure: '06:00',
    arrival: '08:15',
    duration: '2h 15m',
    price: 4999,
    originalPrice: 7999,
    stops: 0,
    aircraft: 'Boeing 737',
    class: 'Economy'
  },
  {
    id: 'SG301',
    airline: 'SpiceJet',
    flightNumber: 'SG 301',
    from: 'Surat',
    to: 'Goa',
    departure: '07:30',
    arrival: '09:15',
    duration: '1h 45m',
    price: 4999,
    originalPrice: 7999,
    stops: 0,
    aircraft: 'Boeing 737',
    class: 'Economy'
  },
  {
    id: 'EK502',
    airline: 'Emirates',
    flightNumber: 'EK 502',
    from: 'Mumbai',
    to: 'Dubai',
    departure: '03:45',
    arrival: '06:15',
    duration: '3h 30m',
    price: 14999,
    originalPrice: 22999,
    stops: 0,
    aircraft: 'Boeing 777',
    class: 'Economy'
  },
  {
    id: 'AI132',
    airline: 'Air India',
    flightNumber: 'AI 132',
    from: 'Delhi',
    to: 'Dubai',
    departure: '02:30',
    arrival: '05:00',
    duration: '3h 30m',
    price: 12999,
    originalPrice: 19999,
    stops: 0,
    aircraft: 'Boeing 787',
    class: 'Economy'
  },
  {
    id: 'EK503',
    airline: 'Emirates',
    flightNumber: 'EK 503',
    from: 'Abu Dhabi',
    to: 'Mumbai',
    departure: '08:00',
    arrival: '13:30',
    duration: '3h 30m',
    price: 13999,
    originalPrice: 20999,
    stops: 0,
    aircraft: 'Airbus A380',
    class: 'Economy'
  },
  {
    id: 'SG201',
    airline: 'SpiceJet',
    flightNumber: 'SG 201',
    from: 'Mumbai',
    to: 'Delhi',
    departure: '14:30',
    arrival: '16:45',
    duration: '2h 15m',
    price: 5499,
    originalPrice: 8499,
    stops: 0,
    aircraft: 'Boeing 737 MAX',
    class: 'Economy'
  },
  {
    id: 'UK955',
    airline: 'Vistara',
    flightNumber: 'UK 955',
    from: 'Mumbai',
    to: 'Delhi',
    departure: '20:15',
    arrival: '22:30',
    duration: '2h 15m',
    price: 6999,
    originalPrice: 9999,
    stops: 0,
    aircraft: 'Airbus A320',
    class: 'Premium Economy'
  },
  {
    id: 'EK501',
    airline: 'Emirates',
    flightNumber: 'EK 501',
    from: 'Mumbai',
    to: 'Dubai',
    departure: '03:45',
    arrival: '06:15',
    duration: '3h 30m',
    price: 14999,
    originalPrice: 22999,
    stops: 0,
    aircraft: 'Boeing 777',
    class: 'Economy'
  },
  {
    id: 'AI131',
    airline: 'Air India',
    flightNumber: 'AI 131',
    from: 'Delhi',
    to: 'Dubai',
    departure: '02:30',
    arrival: '05:00',
    duration: '3h 30m',
    price: 12999,
    originalPrice: 19999,
    stops: 0,
    aircraft: 'Boeing 787',
    class: 'Economy'
  }
];

export const cities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad',
  'Surat', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal',
  'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara', 'Ghaziabad', 'Ludhiana',
  'Agra', 'Nashik', 'Faridabad', 'Meerut', 'Rajkot', 'Kalyan-Dombivali', 'Vasai-Virar',
  'Varanasi', 'Srinagar', 'Aurangabad', 'Dhanbad', 'Amritsar', 'Navi Mumbai', 'Allahabad',
  'Ranchi', 'Howrah', 'Coimbatore', 'Jabalpur', 'Gwalior', 'Vijayawada', 'Jodhpur',
  'Madurai', 'Raipur', 'Kota', 'Guwahati', 'Chandigarh', 'Solapur', 'Hubli-Dharwad',
  'Dubai', 'Abu Dhabi', 'Sharjah', 'Bangkok', 'Singapore', 'Kuala Lumpur', 'London',
  'Paris', 'New York', 'Los Angeles', 'Toronto', 'Sydney', 'Melbourne', 'Tokyo', 'Goa'
];