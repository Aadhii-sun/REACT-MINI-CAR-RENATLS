import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCar, FaUsers, FaMoneyBillWave, FaCalendarAlt, FaChartLine } from 'react-icons/fa';
import { FiRefreshCw } from 'react-icons/fi';
import { BookingContext } from '../context/BookingContext';
import AdminHeader from './AdminHeader';
import AdminFooter from './AdminFooter';

const AdminDashboard = ({ auth }) => {
  const navigate = useNavigate();
  const { cars, bookings, cancelBooking } = useContext(BookingContext);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!auth?.isAuthenticated || !auth?.isAdmin) {
      navigate('/login');
    }
  }, [auth, navigate]);

  // Calculate stats from actual data
  const stats = {
    totalCars: cars.length,
    bookings: bookings.length,
    revenue: bookings.reduce((sum, booking) => sum + (booking.totalPrice || booking.amount), 0),
    users: [...new Set(bookings.map(b => b.userId))].length
  };

  // Prepare recent bookings data (last 5 bookings)
  const recentBookings = bookings
    .sort((a, b) => new Date(b.startDate) - new Date(a.startDate))
    .slice(0, 5)
    .map(booking => {
      const car = cars.find(c => c.id === booking.carId);
      return {
        ...booking,
        carName: car?.name || 'Unknown Car',
        userDisplay: `User ${booking.userId}`,
        formattedDate: new Date(booking.startDate).toLocaleDateString(),
        amount: booking.totalPrice || booking.amount
      };
    });

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      cancelBooking(bookingId);
    }
  };

  const refreshData = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <div className="text-xl text-indigo-800">Loading dashboard...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex flex-col">
      
      
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-indigo-900">Admin Dashboard</h1>
            <p className="text-indigo-700">Welcome back, {auth?.name || 'Admin'}</p>
          </div>
          <button 
            onClick={refreshData}
            disabled={refreshing}
            className="flex items-center px-4 py-2 bg-white border border-indigo-100 rounded-lg shadow-sm hover:bg-indigo-50 transition-colors disabled:opacity-50 text-indigo-700"
          >
            <FiRefreshCw className={`mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh Data
          </button>
        </div>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            icon={<FaCar className="text-2xl" />}
            title="Total Cars"
            value={stats.totalCars}
            trend="up"
            change="+5 this week"
            color="bg-indigo-50"
            textColor="text-indigo-600"
            borderColor="border-indigo-200"
          />
          <StatCard 
            icon={<FaUsers className="text-2xl" />}
            title="Registered Users"
            value={stats.users}
            trend="up"
            change="+12 this week"
            color="bg-purple-50"
            textColor="text-purple-600"
            borderColor="border-purple-200"
          />
          <StatCard 
            icon={<FaMoneyBillWave className="text-2xl" />}
            title="Total Revenue"
            value={`$${stats.revenue.toLocaleString()}`}
            trend="up"
            change="+$3,200 this week"
            color="bg-blue-50"
            textColor="text-blue-600"
            borderColor="border-blue-200"
          />
          <StatCard 
            icon={<FaCalendarAlt className="text-2xl" />}
            title="Bookings"
            value={stats.bookings}
            trend="up"
            change="+18 this week"
            color="bg-violet-50"
            textColor="text-violet-600"
            borderColor="border-violet-200"
          />
        </div>

        {/* Recent Bookings Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-indigo-100">
          <div className="p-6 border-b border-indigo-100 bg-gradient-to-r from-indigo-50 to-purple-50">
            <h2 className="text-xl font-semibold text-indigo-900">Recent Bookings</h2>
            <p className="text-indigo-700 mt-1">Latest bookings from your fleet</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-indigo-100">
              <thead className="bg-indigo-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">Car</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">Dates</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-indigo-100">
                {recentBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-indigo-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-900">#{booking.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-900">{booking.carName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-700">{booking.userDisplay}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-700">
                      {booking.formattedDate} - {new Date(booking.endDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-700">
                      ${booking.amount}
                    </td>``
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        booking.status === 'completed' ? 'bg-green-100 text-green-800' :
                        booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {booking.status !== 'cancelled' && (
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <AdminFooter />
    </div>
  );
};

const StatCard = ({ icon, title, value, trend, change, color, textColor, borderColor }) => (
  <motion.div 
    className={`${color} p-6 rounded-xl shadow-sm border ${borderColor} flex flex-col`}
    whileHover={{ y: -5 }}
    transition={{ duration: 0.2 }}
  >
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-lg ${textColor.replace('text-', 'bg-').replace('-600', '-100')}`}>
        {icon}
      </div>
      {trend && (
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          trend === 'up' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {change}
        </span>
      )}
    </div>
    <div>
      <p className="text-sm font-medium text-indigo-700">{title}</p>
      <p className={`text-2xl font-bold ${textColor} mt-1`}>{value}</p>
    </div>
  </motion.div>
);

export default AdminDashboard;