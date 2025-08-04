import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  FaArrowLeft, 
  FaGasPump, 
  FaTachometerAlt, 
  FaCalendarAlt, 
  FaCar,
  FaUsers,
  FaCogs,
  FaSnowflake,
  FaSun,
  FaStar,
  FaMapMarkerAlt,
  FaCheckCircle
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import BookingModal from "../components/BookingModal";
import { BookingContext } from "../context/BookingContext";

const CarDetails = ({ auth }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addBooking, bookings } = useContext(BookingContext);
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Check if car is currently booked
  const isCarBooked = bookings.some(booking => 
    booking.carId.toString() === id && booking.status !== 'cancelled'
  );

  useEffect(() => {
    const fetchCarDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch('/data/cars.json');
        if (!response.ok) {
          throw new Error('Failed to fetch car data');
        }
        const cars = await response.json();
        const foundCar = cars.find(c => c.id.toString() === id);
        
        if (!foundCar) {
          throw new Error('Car not found');
        }

        // Ensure images is always an array with fallback to placeholder
        const images = Array.isArray(foundCar.images) ? 
          foundCar.images : 
          [foundCar.image || '/placeholder-car.jpg'];
        
        // Set default values for missing properties
        setCar({
          name: 'Unknown Vehicle',
          rating: '4.5',
          type: 'Standard',
          dailyRate: 0,
          fuelType: 'Unknown',
          mileage: 'N/A',
          year: 'N/A',
          seats: 'N/A',
          features: [],
          description: 'No description available.',
          location: 'Unknown Location',
          available: true,
          ...foundCar,
          images
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCarDetails();
  }, [id]);

  useEffect(() => {
    if (!auth?.isAuthenticated) {
      navigate('/login');
    }
  }, [auth, navigate]);

  const handleImageChange = (index) => {
    setSelectedImage(index);
  };

  const handleBackClick = () => {
    navigate(-1);
  };

  const handleBookNow = () => {
    if (isCarBooked) {
      alert('This vehicle is currently booked and unavailable');
      return;
    }
    if (!car.available) {
      alert('This vehicle is currently unavailable for booking');
      return;
    }
    setShowBookingForm(true);
  };

  const handleBookingConfirm = (bookingData) => {
    try {
      // Add the booking to the context
      addBooking(bookingData);
      
      // Show success message
      setBookingSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setBookingSuccess(false);
      }, 3000);
      
      // Close the modal
      setShowBookingForm(false);
      
      console.log('Booking confirmed:', bookingData);
    } catch (error) {
      console.error('Error confirming booking:', error);
      alert('There was an error confirming your booking. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading car details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-6">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Vehicle</h2>
        <p className="text-gray-600 mb-6 max-w-md">{error}</p>
        <button
          onClick={() => navigate('/')}
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-medium py-2 px-6 rounded-full transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  if (!car) return null;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header auth={auth} />
      
      {/* Success Message */}
      {bookingSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center"
        >
          <FaCheckCircle className="mr-2" />
          <span>Booking confirmed successfully!</span>
        </motion.div>
      )}
      
      <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <button 
          onClick={handleBackClick}
          className="flex items-center text-cyan-600 hover:text-cyan-800 mb-6 transition-colors"
          aria-label="Go back to previous page"
        >
          <FaArrowLeft className="mr-2" />
          Back to Vehicles
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-md overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative h-80 md:h-96 bg-gray-100 rounded-lg overflow-hidden">
                <img 
                  src={car.images[selectedImage]} 
                  alt={car.name}
                  className="w-full h-full object-cover transition-opacity duration-300"
                  loading="lazy"
                />
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {car.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => handleImageChange(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${selectedImage === index ? 'bg-cyan-500' : 'bg-white bg-opacity-50'}`}
                      aria-label={`View image ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-4 gap-3">
                {car.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => handleImageChange(index)}
                    className={`h-20 bg-gray-100 rounded-md overflow-hidden transition-all ${
                      selectedImage === index ? 
                      'ring-2 ring-cyan-500' : 
                      'hover:ring-1 hover:ring-gray-300'
                    }`}
                    aria-label={`Thumbnail ${index + 1}`}
                  >
                    <img 
                      src={img} 
                      alt="" 
                      className="w-full h-full object-cover" 
                      loading="lazy" 
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Car Details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{car.name}</h1>
                <div className="flex items-center mt-2">
                  <div className="flex items-center bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-sm">
                    <FaStar className="mr-1" />
                    <span>{car.rating}</span>
                  </div>
                  <span className="ml-3 text-sm text-gray-500">{car.type}</span>
                </div>
              </div>

              {/* Pricing */}
              <div className="bg-cyan-50 p-4 rounded-lg border border-cyan-100">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">${car.dailyRate}</span>
                    <span className="text-gray-500"> / day</span>
                    {car.monthlyRate && (
                      <p className="text-sm text-gray-600 mt-1">
                        ${car.monthlyRate} / month (save {Math.round(100 - (car.monthlyRate / (car.dailyRate * 30) * 100))}%)
                      </p>
                    )}
                  </div>
                  <button 
                    onClick={handleBookNow}
                    className={`bg-cyan-500 text-white font-medium py-2 px-6 rounded-full transition-colors shadow-md ${
                      !isCarBooked && car.available ? 
                      'hover:bg-cyan-600 hover:shadow-lg' : 
                      'opacity-70 cursor-not-allowed'
                    }`}
                    disabled={isCarBooked || !car.available}
                  >
                    {isCarBooked ? 'Currently Booked' : car.available ? 'Book Now' : 'Unavailable'}
                  </button>
                </div>
              </div>

              {/* Key Specifications */}
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-900">Key Specifications</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <FaGasPump className="text-gray-500 mr-3 text-lg" />
                    <div>
                      <p className="text-sm text-gray-500">Fuel Type</p>
                      <p className="font-medium">{car.fuelType}</p>
                    </div>
                  </div>
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <FaTachometerAlt className="text-gray-500 mr-3 text-lg" />
                    <div>
                      <p className="text-sm text-gray-500">Mileage</p>
                      <p className="font-medium">{car.mileage}</p>
                    </div>
                  </div>
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <FaCalendarAlt className="text-gray-500 mr-3 text-lg" />
                    <div>
                      <p className="text-sm text-gray-500">Year</p>
                      <p className="font-medium">{car.year}</p>
                    </div>
                  </div>
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <FaUsers className="text-gray-500 mr-3 text-lg" />
                    <div>
                      <p className="text-sm text-gray-500">Seats</p>
                      <p className="font-medium">{car.seats}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features */}
              {car.features.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold text-gray-900">Features</h2>
                  <div className="flex flex-wrap gap-2">
                    {car.features.map((feature, index) => (
                      <span 
                        key={index} 
                        className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Full Description */}
          <div className="p-6 border-t border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Description</h2>
            <p className="text-gray-600 whitespace-pre-line">{car.description}</p>
          </div>

          {/* Location & Availability */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-50 border-t border-gray-200">
            <div>
              <h3 className="flex items-center text-lg font-semibold text-gray-900 mb-3">
                <FaMapMarkerAlt className="text-cyan-500 mr-2" />
                Pickup Location
              </h3>
              <p className="text-gray-600">123 Rental Street, Downtown, {car.location}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Availability</h3>
              <div className="flex items-center">
                <span className={`w-3 h-3 rounded-full mr-2 ${!isCarBooked && car.available ? 'bg-green-500' : 'bg-red-500'}`}></span>
                <span className="text-gray-600">
                  {isCarBooked ? 'Currently Booked' : car.available ? 'Available for Booking' : 'Unavailable'}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Booking Modal */}
      {showBookingForm && (
        <BookingModal 
          car={car} 
          onClose={() => setShowBookingForm(false)}
          onConfirm={handleBookingConfirm}
          auth={auth}
        />
      )}

      <Footer />
    </div>
  );
};

export default CarDetails;