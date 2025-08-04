import React, { createContext, useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useLocalStorage('speedyrentals_bookings', []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await fetch('/data/cars.json');
        if (!response.ok) {
          throw new Error('Failed to fetch cars data');
        }
        const data = await response.json();
        setCars(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  const addBooking = (newBooking) => {
    const bookingWithId = {
      ...newBooking,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: newBooking.status || 'confirmed' // Use existing status or default to confirmed
    };
    
    setBookings(prevBookings => [bookingWithId, ...prevBookings]);
    
    // Return the created booking for immediate use
    return bookingWithId;
  };

  const cancelBooking = (bookingId) => {
    setBookings(prevBookings => {
      const updatedBookings = prevBookings.map(booking => 
        booking.id === bookingId 
          ? { ...booking, status: 'cancelled' }
          : booking
      );
      return updatedBookings;
    });
  };

  const updateBooking = (bookingId, updates) => {
    setBookings(prevBookings => 
      prevBookings.map(booking => 
        booking.id === bookingId 
          ? { ...booking, ...updates }
          : booking
      )
    );
  };

  const getBookingById = (bookingId) => {
    return bookings.find(booking => booking.id === bookingId);
  };

  const getUserBookings = (userId) => {
    return bookings.filter(booking => booking.userId === userId);
  };

  const getActiveBookings = () => {
    const now = new Date();
    return bookings.filter(booking => {
      const startDate = new Date(booking.startDate);
      const endDate = new Date(booking.endDate);
      return booking.status === 'confirmed' && now >= startDate && now <= endDate;
    });
  };

  const getUpcomingBookings = () => {
    const now = new Date();
    return bookings.filter(booking => {
      const startDate = new Date(booking.startDate);
      return booking.status === 'confirmed' && startDate > now;
    });
  };

  const getCompletedBookings = () => {
    const now = new Date();
    return bookings.filter(booking => {
      const endDate = new Date(booking.endDate);
      return booking.status === 'confirmed' && endDate < now;
    });
  };

  const getTotalRevenue = () => {
    return bookings
      .filter(booking => booking.status === 'confirmed')
      .reduce((sum, booking) => sum + (booking.totalPrice || 0), 0);
  };

  const getBookingsByDateRange = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    return bookings.filter(booking => {
      const bookingStart = new Date(booking.startDate);
      const bookingEnd = new Date(booking.endDate);
      
      return bookingStart <= end && bookingEnd >= start;
    });
  };

  return (
    <BookingContext.Provider 
      value={{ 
        cars, 
        bookings, 
        loading, 
        error,
        addBooking,
        cancelBooking,
        updateBooking,
        getBookingById,
        getUserBookings,
        getActiveBookings,
        getUpcomingBookings,
        getCompletedBookings,
        getTotalRevenue,
        getBookingsByDateRange
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};