import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaCar, 
  FaCalendarAlt, 
  FaMoneyBillWave, 
  FaTimes, 
  FaCheckCircle,
  FaClock,
  FaUser,
  FaMapMarkerAlt
} from 'react-icons/fa';
import { BookingContext } from '../context/BookingContext';
import Header from './Header';
import Footer from './Footer';

const UserDashboard = ({ auth, setAuth }) => {
  const navigate = useNavigate();
  const { bookings, cancelBooking } = useContext(BookingContext);
  const [userBookings, setUserBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth?.isAuthenticated) {
      navigate('/login');
      return;
    }

    // Filter bookings for current user and exclude cancelled bookings
    const currentUserBookings = bookings.filter(
      booking => (booking.userId === auth.user?.id || booking.userId === 'guest') && booking.status !== 'cancelled'
    );
    
    // Sort by creation date (newest first)
    const sortedBookings = currentUserBookings.sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );
    
    setUserBookings(sortedBookings);
    setLoading(false);
  }, [bookings, auth, navigate]);

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      cancelBooking(bookingId);
      alert('Booking cancelled successfully! The car is now available for booking again.');
    }
  };

  const getBookingStatus = (booking) => {
    // First check if the booking is already cancelled
    if (booking.status === 'cancelled') {
      return { status: 'cancelled', color: 'bg-red-100 text-red-800', icon: <FaTimes /> };
    }

    const startDate = new Date(booking.startDate);
    const endDate = new Date(booking.endDate);
    const now = new Date();

    if (now < startDate) {
      return { status: 'upcoming', color: 'bg-blue-100 text-blue-800', icon: <FaClock /> };
    } else if (now >= startDate && now <= endDate) {
      return { status: 'active', color: 'bg-green-100 text-green-800', icon: <FaCheckCircle /> };
    } else {
      return { status: 'completed', color: 'bg-gray-100 text-gray-800', icon: <FaCheckCircle /> };
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-xl">Loading your bookings...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header auth={auth} setAuth={setAuth} />
      
      <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
          <p className="text-gray-600 mt-2">Welcome back, {auth?.user?.name || 'User'}</p>
          
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div 
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <FaCalendarAlt className="text-blue-600 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                <p className="text-2xl font-bold text-gray-900">{userBookings.length}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <FaMoneyBillWave className="text-green-600 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Spent</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${userBookings.reduce((sum, booking) => sum + (booking.totalPrice || 0), 0).toLocaleString()}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <FaCar className="text-purple-600 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Bookings</p>
                <p className="text-2xl font-bold text-gray-900">
                  {userBookings.filter(booking => {
                    const status = getBookingStatus(booking);
                    return status.status === 'active';
                  }).length}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bookings List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Booking History</h2>
          </div>

          {userBookings.length === 0 ? (
            <div className="p-8 text-center">
              <FaCar className="mx-auto text-gray-400 text-4xl mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
              <p className="text-gray-600 mb-6">Start exploring our fleet and make your first booking!</p>
              <button
                onClick={() => navigate('/')}
                className="bg-cyan-600 text-white px-6 py-2 rounded-lg hover:bg-cyan-700 transition-colors"
              >
                Browse Cars
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {userBookings.map((booking) => {
                const statusInfo = getBookingStatus(booking);
                return (
                  <motion.div
                    key={booking.id}
                    className="p-6 hover:bg-gray-50 transition-colors"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <div className="flex items-start space-x-4">
                          <img
                            src={booking.carImage || '/placeholder-car.jpg'}
                            alt={booking.carName}
                            className="w-20 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className="text-lg font-semibold text-gray-900">
                                {booking.carName}
                              </h3>
                              <span className={`px-3 py-1 text-xs font-medium rounded-full flex items-center ${statusInfo.color}`}>
                                {statusInfo.icon}
                                <span className="ml-1 capitalize">{statusInfo.status}</span>
                              </span>
                            </div>
                            
                            <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                              <div className="flex items-center">
                                <FaCalendarAlt className="mr-2 text-gray-400" />
                                <span>{formatDate(booking.startDate)} - {formatDate(booking.endDate)}</span>
                              </div>
                              <div className="flex items-center">
                                <FaUser className="mr-2 text-gray-400" />
                                <span>{booking.userName}</span>
                              </div>
                              <div className="flex items-center">
                                <FaMoneyBillWave className="mr-2 text-gray-400" />
                                <span>${booking.totalPrice?.toFixed(2)}</span>
                              </div>
                            </div>

                            {booking.specialRequests && (
                              <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                                <p className="text-sm text-gray-700">
                                  <strong>Special Requests:</strong> {booking.specialRequests}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col space-y-2">
                        {statusInfo.status === 'upcoming' && booking.status === 'confirmed' && (
                          <button
                            onClick={() => handleCancelBooking(booking.id)}
                            className="flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                          >
                            <FaTimes className="mr-2" />
                            Cancel Booking
                          </button>
                        )}
                        
                        <div className="text-xs text-gray-500 text-center">
                          Booked on {formatDate(booking.createdAt)}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default UserDashboard; 