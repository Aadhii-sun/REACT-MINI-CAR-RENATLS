import React, { useState, useEffect } from 'react';
import { FaTimes, FaCalendarAlt, FaClock, FaUser, FaCar, FaExclamationTriangle } from 'react-icons/fa';

const BookingModal = ({ car, onClose, onConfirm, auth }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [totalDays, setTotalDays] = useState(0);
  const [estimatedTotal, setEstimatedTotal] = useState(0);

  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const timeDiff = end.getTime() - start.getTime();
      const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;

      setTotalDays(daysDiff);
      setEstimatedTotal(daysDiff * car?.dailyRate);

      if (end < start) {
        setError('End date cannot be before start date');
      } else {
        setError(null);
      }
    } else {
      setTotalDays(0);
      setEstimatedTotal(0);
    }
  }, [startDate, endDate, car?.dailyRate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      if (!startDate || !endDate) {
        throw new Error('Please select both dates');
      }
      if (new Date(endDate) < new Date(startDate)) {
        throw new Error('End date cannot be before start date');
      }
      if (totalDays < 1) {
        throw new Error('Minimum booking duration is 1 day');
      }
      if (typeof onConfirm !== 'function') {
        throw new Error('Booking confirmation is not available');
      }

      const bookingData = {
        startDate,
        endDate,
        totalDays,
        specialRequests,
        totalPrice: estimatedTotal,
        carId: car.id,
        carName: car.name,
        carImage: car.image || car.images?.[0],
        userId: auth?.user?.id || 'guest',
        userName: auth?.user?.name || 'Guest User',
        userEmail: auth?.user?.email || 'guest@example.com'
      };

      onConfirm(bookingData);
      onClose(); // Close modal after successful booking
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!car) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md relative">
        {/* Modal Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-xl font-semibold flex items-center">
            <FaCar className="mr-2 text-cyan-600" />
            Book {car.name}
          </h3>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            disabled={isSubmitting}
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md flex items-start">
              <FaExclamationTriangle className="mt-1 mr-2 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              {/* User Info */}
              {auth?.user && (
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <FaUser className="text-gray-500 mr-3" />
                  <div>
                    <p className="font-medium">{auth.user.name}</p>
                    <p className="text-sm text-gray-500">{auth.user.email}</p>
                  </div>
                </div>
              )}

              {/* Date Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="flex items-center text-sm font-medium text-gray-700">
                    <FaCalendarAlt className="mr-2" />
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full p-2 border rounded-md"
                    min={new Date().toISOString().split('T')[0]}
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center text-sm font-medium text-gray-700">
                    <FaClock className="mr-2" />
                    End Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full p-2 border rounded-md"
                    min={startDate || new Date().toISOString().split('T')[0]}
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Special Requests */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Special Requests
                </label>
                <textarea
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full p-2 border rounded-md"
                  rows={3}
                  placeholder="Any special requirements or notes..."
                  disabled={isSubmitting}
                />
              </div>

              {/* Price Summary */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span>Daily Rate:</span>
                  <span>${car.dailyRate}/day</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Total Days:</span>
                  <span>{totalDays} day{totalDays !== 1 ? 's' : ''}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span>Estimated Total:</span>
                  <span>${estimatedTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-6 flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-cyan-600 text-white rounded-md hover:bg-cyan-700 disabled:opacity-50"
                disabled={isSubmitting || error || totalDays < 1}
              >
                {isSubmitting ? 'Processing...' : 'Confirm Booking'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;

