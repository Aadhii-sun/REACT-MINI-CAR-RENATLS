import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaCalendarAlt, 
  FaEdit, 
  FaSave, 
  FaTimes,
  FaCar,
  FaMoneyBillWave,
  FaHistory,
  FaShieldAlt
} from 'react-icons/fa';
import { BookingContext } from '../context/BookingContext';
import Header from './Header';
import Footer from './Footer';

const UserProfile = ({ auth, setAuth }) => {
  const navigate = useNavigate();
  const { getUserBookings, getTotalRevenue } = useContext(BookingContext);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userStats, setUserStats] = useState({
    totalBookings: 0,
    totalSpent: 0,
    activeBookings: 0,
    completedBookings: 0
  });

  // Form state for editing
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  useEffect(() => {
    if (!auth?.isAuthenticated) {
      navigate('/login');
      return;
    }

    // Initialize form data with current user data
    setFormData({
      name: auth.user?.name || '',
      email: auth.user?.email || '',
      phone: auth.user?.phone || '',
      address: auth.user?.address || ''
    });

    // Calculate user statistics
    const userBookings = getUserBookings(auth.user?.id || 'guest');
    const totalSpent = getTotalRevenue();
    
    const now = new Date();
    const activeBookings = userBookings.filter(booking => {
      const startDate = new Date(booking.startDate);
      const endDate = new Date(booking.endDate);
      return booking.status === 'confirmed' && now >= startDate && now <= endDate;
    }).length;

    const completedBookings = userBookings.filter(booking => {
      const endDate = new Date(booking.endDate);
      return booking.status === 'confirmed' && endDate < now;
    }).length;

    setUserStats({
      totalBookings: userBookings.length,
      totalSpent,
      activeBookings,
      completedBookings
    });

    setLoading(false);
  }, [auth, navigate, getUserBookings, getTotalRevenue]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    // Update the auth state with new user data
    const updatedAuth = {
      ...auth,
      user: {
        ...auth.user,
        ...formData
      }
    };
    
    setAuth(updatedAuth);
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Reset form data to original values
    setFormData({
      name: auth.user?.name || '',
      email: auth.user?.email || '',
      phone: auth.user?.phone || '',
      address: auth.user?.address || ''
    });
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-xl">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header auth={auth} setAuth={setAuth} />
      
      <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-600 mt-2">Manage your account information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-2">
            <motion.div 
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-cyan-50 to-blue-50">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center px-3 py-1 text-sm bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
                    >
                      <FaEdit className="mr-2" />
                      Edit Profile
                    </button>
                  ) : (
                    <div className="flex space-x-2">
                      <button
                        onClick={handleSave}
                        className="flex items-center px-3 py-1 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <FaSave className="mr-2" />
                        Save
                      </button>
                      <button
                        onClick={handleCancel}
                        className="flex items-center px-3 py-1 text-sm bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                      >
                        <FaTimes className="mr-2" />
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaUser className="inline mr-2" />
                      Full Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    ) : (
                      <p className="p-3 bg-gray-50 rounded-lg text-gray-900">
                        {auth.user?.name || 'Not provided'}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaEnvelope className="inline mr-2" />
                      Email Address
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        placeholder="Enter your email"
                      />
                    ) : (
                      <p className="p-3 bg-gray-50 rounded-lg text-gray-900">
                        {auth.user?.email || 'Not provided'}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaPhone className="inline mr-2" />
                      Phone Number
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        placeholder="Enter your phone number"
                      />
                    ) : (
                      <p className="p-3 bg-gray-50 rounded-lg text-gray-900">
                        {auth.user?.phone || 'Not provided'}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FaCalendarAlt className="inline mr-2" />
                      Member Since
                    </label>
                    <p className="p-3 bg-gray-50 rounded-lg text-gray-900">
                      {auth.user?.createdAt ? 
                        new Date(auth.user.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        }) : 
                        'Recently joined'
                      }
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address
                  </label>
                  {isEditing ? (
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      placeholder="Enter your address"
                    />
                  ) : (
                    <p className="p-3 bg-gray-50 rounded-lg text-gray-900">
                      {auth.user?.address || 'Not provided'}
                    </p>
                  )}
                </div>

                {auth.isAdmin && (
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center">
                      <FaShieldAlt className="text-yellow-600 mr-2" />
                      <span className="text-yellow-800 font-medium">Administrator Account</span>
                    </div>
                    <p className="text-yellow-700 text-sm mt-1">
                      You have administrative privileges and can access the admin dashboard.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Statistics Sidebar */}
          <div className="space-y-6">
            {/* User Stats */}
            <motion.div 
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Statistics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center">
                    <FaCar className="text-blue-600 mr-3" />
                    <span className="text-sm font-medium text-gray-700">Total Bookings</span>
                  </div>
                  <span className="text-lg font-bold text-blue-600">{userStats.totalBookings}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center">
                    <FaMoneyBillWave className="text-green-600 mr-3" />
                    <span className="text-sm font-medium text-gray-700">Total Spent</span>
                  </div>
                  <span className="text-lg font-bold text-green-600">${userStats.totalSpent.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div className="flex items-center">
                    <FaHistory className="text-purple-600 mr-3" />
                    <span className="text-sm font-medium text-gray-700">Active Bookings</span>
                  </div>
                  <span className="text-lg font-bold text-purple-600">{userStats.activeBookings}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <FaCalendarAlt className="text-gray-600 mr-3" />
                    <span className="text-sm font-medium text-gray-700">Completed</span>
                  </div>
                  <span className="text-lg font-bold text-gray-600">{userStats.completedBookings}</span>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div 
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="w-full flex items-center justify-center px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
                >
                  <FaCar className="mr-2" />
                  View My Bookings
                </button>
                <button
                  onClick={() => navigate('/')}
                  className="w-full flex items-center justify-center px-4 py-2 border border-cyan-600 text-cyan-600 rounded-lg hover:bg-cyan-50 transition-colors"
                >
                  Browse Cars
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default UserProfile; 