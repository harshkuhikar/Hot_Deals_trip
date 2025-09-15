import React, { useState } from 'react';
import { X, Calendar, Users, Bed, CreditCard, Check, Loader } from 'lucide-react';
import { Hotel, BookingData } from '../types';
import { useAuth } from '../contexts/AuthContext';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  hotel: Hotel | null;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, hotel }) => {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [bookingData, setBookingData] = useState<Partial<BookingData>>({
    checkIn: '',
    checkOut: '',
    guests: 2,
    rooms: 1,
    guestName: user?.name || '',
    guestEmail: user?.email || '',
    guestPhone: '',
    specialRequests: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setBookingData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const calculateTotalPrice = () => {
    if (!hotel || !bookingData.checkIn || !bookingData.checkOut) return 0;
    
    const checkIn = new Date(bookingData.checkIn);
    const checkOut = new Date(bookingData.checkOut);
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
    const pricePerNight = parseInt(hotel.price.replace(/[^\d]/g, ''));
    
    return nights * pricePerNight * (bookingData.rooms || 1);
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!bookingData.checkIn) {
      newErrors.checkIn = 'Check-in date is required';
    }
    if (!bookingData.checkOut) {
      newErrors.checkOut = 'Check-out date is required';
    }
    if (bookingData.checkIn && bookingData.checkOut) {
      const checkIn = new Date(bookingData.checkIn);
      const checkOut = new Date(bookingData.checkOut);
      if (checkOut <= checkIn) {
        newErrors.checkOut = 'Check-out must be after check-in';
      }
      if (checkIn < new Date()) {
        newErrors.checkIn = 'Check-in date cannot be in the past';
      }
    }
    if (!bookingData.guests || bookingData.guests < 1) {
      newErrors.guests = 'At least 1 guest is required';
    }
    if (!bookingData.rooms || bookingData.rooms < 1) {
      newErrors.rooms = 'At least 1 room is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!bookingData.guestName) {
      newErrors.guestName = 'Guest name is required';
    }
    if (!bookingData.guestEmail) {
      newErrors.guestEmail = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(bookingData.guestEmail)) {
      newErrors.guestEmail = 'Email is invalid';
    }
    if (!bookingData.guestPhone) {
      newErrors.guestPhone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(bookingData.guestPhone.replace(/\D/g, ''))) {
      newErrors.guestPhone = 'Phone number must be 10 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleBooking = async () => {
    if (!hotel) return;
    
    setIsLoading(true);
    try {
      // Simulate booking API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const finalBookingData: BookingData = {
        hotelId: hotel.id,
        hotelName: hotel.name,
        checkIn: bookingData.checkIn!,
        checkOut: bookingData.checkOut!,
        guests: bookingData.guests!,
        rooms: bookingData.rooms!,
        totalPrice: calculateTotalPrice(),
        guestName: bookingData.guestName!,
        guestEmail: bookingData.guestEmail!,
        guestPhone: bookingData.guestPhone!,
        specialRequests: bookingData.specialRequests
      };

      // Store booking in localStorage (in real app, this would be sent to backend)
      const existingBookings = JSON.parse(localStorage.getItem('hotdealstrip_bookings') || '[]');
      existingBookings.push({
        ...finalBookingData,
        id: Date.now().toString(),
        bookingDate: new Date().toISOString(),
        status: 'confirmed'
      });
      localStorage.setItem('hotdealstrip_bookings', JSON.stringify(existingBookings));
      
      setStep(4); // Success step
    } catch (error) {
      console.error('Booking error:', error);
      setErrors({ general: 'Booking failed. Please try again.' });
    }I'll add complete authentication functionality and hotel booking system with working forms and popups. This will include login/register modals, hotel booking forms, and proper state management.
  }
}

<boltArtifact id="add-authentication-booking-system" title="Add Authentication and Hotel Booking System">