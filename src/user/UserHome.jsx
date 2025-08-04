import React, { useState, useEffect, useContext } from 'react';
import { FaSearch, FaStar, FaFilter, FaTimes, FaCalendarAlt, FaGasPump, FaTachometerAlt, FaCar } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { BookingContext } from '../context/BookingContext';
import Header from './Header';
import Footer from './Footer';
import Services from './Services';
import BookingModal from '../components/BookingModal';

const PLACEHOLDER_IMAGE = "https://placehold.co/300x200?text=Image+Not+Found";
const MAX_PRICE = 1000;

const UserHome = ({ auth, setAuth }) => {
  const navigate = useNavigate();
  const { cars: contextCars, bookings, addBooking } = useContext(BookingContext);
  
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState([0, MAX_PRICE]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [availableCarsCount, setAvailableCarsCount] = useState(0);

  const bookedCarIds = bookings
    .filter(booking => booking.status !== 'cancelled')
    .map(booking => booking.carId);

  const filteredCars = contextCars.filter((car) => {
    // Check if car is currently booked
    const isBooked = bookedCarIds.includes(car.id);
    
    const matchesTab = activeTab === "all" || 
                      car.type?.toLowerCase() === activeTab.toLowerCase();
    const matchesSearch = !searchQuery.trim() ||
      ["name", "brand", "type", "description"].some(prop =>
        car[prop]?.toLowerCase().includes(searchQuery.toLowerCase().trim())
      );
    const matchesPrice = car.dailyRate >= priceRange[0] && 
                         car.dailyRate <= priceRange[1];
    
    // Only show cars that are not booked AND match other filters
    return !isBooked && matchesTab && matchesSearch && matchesPrice;
  });

  // Update available cars count when bookings change
  useEffect(() => {
    setAvailableCarsCount(filteredCars.length);
  }, [filteredCars]);

  const handleBookClick = (car) => {
    setSelectedCar(car);
    setShowBookingModal(true);
  };

  const confirmBooking = (bookingData) => {
  if (!selectedCar) {
    alert('No car selected for booking');
    return;
  }

  const completeBooking = {
    ...bookingData,
    carId: selectedCar.id,
    carName: selectedCar.name,
    carImage: selectedCar.image,
    userId: auth?.user?.id || 'guest',
    createdAt: new Date().toISOString()
  };

  addBooking(completeBooking);
  setShowBookingModal(false);
  alert(`Successfully booked ${selectedCar.name}!`);
};

  const handleSearch = (e) => {
    e.preventDefault();
  };

  const handlePriceRangeChange = (index, value) => {
    const newValue = parseInt(value);
    const newPriceRange = [...priceRange];
    
    if (index === 0) {
      newPriceRange[0] = Math.min(newValue, priceRange[1]);
    } else {
      newPriceRange[1] = Math.max(newValue, priceRange[0]);
    }
    
    setPriceRange(newPriceRange);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading premium vehicles...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center p-6 bg-red-100 rounded-lg max-w-md">
          <h3 className="text-xl font-bold text-red-800 mb-2">
            Error Loading Vehicles
          </h3>
          <p className="text-red-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-100 via-white to-white">
      <Header auth={auth} setAuth={setAuth} />

      <section
        id="home"
        className="relative bg-gradient-to-br from-blue-900 to-indigo-900 text-white py-24"
      >
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Discover <span className="text-cyan-400">Premium</span> Vehicles
          </h1>
          <p className="text-lg text-blue-200 max-w-2xl mx-auto mb-8">
            Experience luxury and performance with our exclusive collection
          </p>

          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative flex items-center">
              <FaSearch className="absolute left-4 text-blue-400" />
              <input
                type="text"
                placeholder="Search for makes, models, or types..."
                className="w-full pl-12 pr-6 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search for vehicles"
              />
              <button
                type="submit"
                className="absolute right-2 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 px-6 rounded-full shadow-lg"
                aria-label="Search"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      <Services />

      <section id="fleet" className="py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div className="flex flex-wrap gap-2">
              {["all", "electric", "luxury", "sports", "suv"].map((tab) => (
                <button
                  key={`tab-${tab}`}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-full text-sm font-medium ${
                    activeTab === tab
                      ? "bg-cyan-500 text-white shadow-md"
                      : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                  aria-label={`Show ${tab} vehicles`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 text-gray-700"
              aria-label="Toggle filters"
            >
              <FaFilter className="text-gray-500" aria-hidden="true" />
              <span className="font-medium">Filters</span>
            </button>
          </div>

          {showFilters && (
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">
                  Refine Your Search
                </h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
                  aria-label="Close filters"
                >
                  <FaTimes className="text-lg" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-gray-700 mb-3">
                    Price Range (per day)
                  </h3>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">${priceRange[0]}</span>
                    <span className="text-sm font-medium">${priceRange[1]}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="minPrice" className="block text-sm text-gray-500 mb-1">
                        Min Price
                      </label>
                      <input
                        id="minPrice"
                        type="number"
                        min="0"
                        max={MAX_PRICE}
                        value={priceRange[0]}
                        onChange={(e) => handlePriceRangeChange(0, e.target.value)}
                        className="w-full p-2 border rounded"
                      />
                    </div>
                    <div>
                      <label htmlFor="maxPrice" className="block text-sm text-gray-500 mb-1">
                        Max Price
                      </label>
                      <input
                        id="maxPrice"
                        type="number"
                        min="0"
                        max={MAX_PRICE}
                        value={priceRange[1]}
                        onChange={(e) => handlePriceRangeChange(1, e.target.value)}
                        className="w-full p-2 border rounded"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowFilters(false)}
                className="mt-6 w-full py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-medium rounded-lg transition-colors"
              >
                Apply Filters
              </button>
            </div>
          )}

          {filteredCars.length === 0 ? (
            <div className="text-center py-16">
              <h3 className="text-2xl font-bold text-gray-700 mb-2">
                No vehicles found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search criteria
              </p>
              <button
                onClick={() => {
                  setActiveTab("all");
                  setSearchQuery("");
                  setPriceRange([0, MAX_PRICE]);
                }}
                className="mt-4 px-4 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCars.map((car) => (
                <div
                  key={`car-${car.id}`}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
                  onClick={() => navigate(`/cars/${car.id}`)}
                  aria-label={`View details of ${car.name}`}
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={car.image}
                      alt={`Image of ${car.name}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = PLACEHOLDER_IMAGE;
                      }}
                    />

                    <div className="absolute bottom-4 left-4 bg-cyan-500 text-white text-xs font-bold px-2 py-1 rounded">
                      ${car.dailyRate}/day
                    </div>
                    
                    {/* Availability Status */}
                    <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
                      Available
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">
                          {car.name}
                        </h3>
                        <p className="text-sm text-gray-500">{car.type}</p>
                      </div>
                      <div className="flex items-center bg-amber-100 text-amber-800 px-2 py-1 rounded-full">
                        <FaStar className="mr-1 text-xs" aria-hidden="true" />
                        <span className="text-sm font-medium">
                          {car.rating}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {car.description}
                    </p>

                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <div className="flex items-center">
                        <FaTachometerAlt className="mr-1" aria-hidden="true" />
                        <span>{car.mileage || "Unlimited"}</span>
                      </div>
                      <div className="flex items-center">
                        <FaGasPump className="mr-1" aria-hidden="true" />
                        <span>{car.fuelType || "Electric"}</span>
                      </div>
                      <div className="flex items-center">
                        <FaCalendarAlt className="mr-1" aria-hidden="true" />
                        <span>{car.year || "2023"}</span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBookClick(car);
                      }}
                      className="mt-4 w-full py-2 rounded-lg font-medium bg-cyan-500 hover:bg-cyan-600 text-white"
                      aria-label={`Book ${car.name}`}
                    >
                      Reserve Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {showBookingModal && selectedCar && (
        <BookingModal
          car={selectedCar}
          onClose={() => setShowBookingModal(false)}
          onConfirm={confirmBooking}
          auth={auth}
        />
      )}

      <Footer />
    </div>
  );
};

export default UserHome;