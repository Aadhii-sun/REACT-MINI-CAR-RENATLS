// Navbar Component (FuturistNavbar.js)
import { useState, useEffect } from 'react';
import { 
  FaCar, FaUserCircle, FaBars, FaTimes, FaSignOutAlt, 
  FaUserShield, FaPhoneAlt, FaEnvelope, FaSearch, FaCalendarAlt, FaUser
} from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom';

const FuturistNavbar = ({ auth, setAuth }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    if (setAuth) {
      setAuth(null);
    } else {
      localStorage.removeItem('speedyrentals_auth');
    }
    setIsDropdownOpen(false);
    setIsMenuOpen(false);
    navigate('/login');
  };

  const scrollToSection = (sectionId) => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);

    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', `#${sectionId}`);
    }
  };

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    scrollToSection(sectionId);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch(e);
    }
  };

  const ProfileDropdown = () => (
    <div className="relative">
      <button 
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center space-x-2 focus:outline-none group"
      >
        <div className="relative">
          <FaUserCircle className="text-2xl text-cyan-400 group-hover:text-cyan-300 transition-colors" />
          {auth?.isAdmin && (
            <FaUserShield className="absolute -bottom-1 -right-1 text-xs text-yellow-400 bg-blue-900 rounded-full p-1" />
          )}
        </div>
        <span className="text-white group-hover:text-cyan-300 transition-colors">
          {auth?.user?.name || auth?.user?.email?.split('@')[0] || 'User'}
        </span>
      </button>
      
      {isDropdownOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-gray-800 rounded-md shadow-lg py-1 z-50 border border-blue-700">
          <div className="px-4 py-2 border-b border-blue-700">
            <p className="text-sm font-medium text-white">{auth?.user?.name}</p>
            <p className="text-xs text-blue-300 truncate">{auth?.user?.email}</p>
            {auth?.isAdmin && (
              <span className="inline-block mt-1 px-2 py-0.5 text-xs font-semibold bg-yellow-500/20 text-yellow-400 rounded-full">
                Admin
              </span>
            )}
          </div>
          <button 
            onClick={() => {
              navigate('/profile');
              setIsDropdownOpen(false);
            }}
            className="w-full text-left px-4 py-2 text-sm text-blue-200 hover:bg-blue-700/50 hover:text-white transition-colors flex items-center"
          >
            <FaUser className="mr-2" />
            My Profile
          </button>
          <button 
            onClick={() => {
              navigate('/dashboard');
              setIsDropdownOpen(false);
            }}
            className="w-full text-left px-4 py-2 text-sm text-blue-200 hover:bg-blue-700/50 hover:text-white transition-colors flex items-center"
          >
            <FaCalendarAlt className="mr-2" />
            My Bookings
          </button>
          {auth?.isAdmin && (
            <button 
              onClick={() => {
                navigate('/admin/dashboard');
                setIsDropdownOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-sm text-blue-200 hover:bg-blue-700/50 hover:text-white transition-colors flex items-center"
            >
              <FaUserShield className="mr-2" />
              Admin Dashboard
            </button>
          )}
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 text-sm text-red-300 hover:bg-red-900/30 hover:text-red-100 transition-colors flex items-center"
          >
            <FaSignOutAlt className="mr-2" /> Logout
          </button>
        </div>
      )}
    </div>
  );

  return (
    <header className={`sticky top-0 transition-all duration-300 z-[50] ${scrolled ? 'bg-blue-900/95 shadow-lg backdrop-blur-sm' : 'bg-gradient-to-r from-blue-900 via-purple-900 to-blue-900'}`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <FaCar className="text-cyan-400 text-2xl" />
            <button 
              onClick={() => navigate('/')}
              className="text-white font-bold text-xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400"
            >
              SPEEDYRENTALS
            </button>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, 'home')}
              className="text-white hover:text-cyan-300 transition-all duration-300 font-medium text-sm uppercase tracking-wider group"
            >
              <span className="group-hover:border-b-2 group-hover:border-cyan-400 pb-1">HOME</span>
            </a>
            <a
              href="#services"
              onClick={(e) => handleNavClick(e, 'services')}
              className="text-white hover:text-cyan-300 transition-all duration-300 font-medium text-sm uppercase tracking-wider group"
            >
              <span className="group-hover:border-b-2 group-hover:border-cyan-400 pb-1">SERVICES</span>
            </a>
            <a
              href="#fleet"
              onClick={(e) => handleNavClick(e, 'fleet')}
              className="text-white hover:text-cyan-300 transition-all duration-300 font-medium text-sm uppercase tracking-wider group"
            >
              <span className="group-hover:border-b-2 group-hover:border-cyan-400 pb-1">FLEET</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="text-white hover:text-cyan-300 transition-all duration-300 font-medium text-sm uppercase tracking-wider group"
            >
              <span className="group-hover:border-b-2 group-hover:border-cyan-400 pb-1">CONTACT</span>
            </a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {auth ? (
              <ProfileDropdown />
            ) : (
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => navigate('/login')}
                  className="text-white hover:text-cyan-300 font-medium"
                >
                  LOGIN
                </button>
                <button 
                  onClick={() => navigate('/register')}
                  className="bg-cyan-500 hover:bg-cyan-600 text-white font-medium py-2 px-5 rounded-full transition-all duration-300 shadow-lg hover:shadow-cyan-500/30"
                >
                  SIGN UP
                </button>
              </div>
            )}
          </div>

          <button 
            className="md:hidden text-white focus:outline-none z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <FaTimes className="text-2xl text-cyan-400" />
            ) : (
              <FaBars className="text-2xl" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden fixed inset-0 bg-gradient-to-b from-blue-900 to-purple-900 z-40 pt-24 px-4 overflow-y-auto">
            <form onSubmit={handleSearch} className="relative mb-6">
              <input
                type="text"
                placeholder="Search vehicles..."
                className="w-full pl-10 pr-4 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button type="submit" className="absolute left-3 top-4 text-blue-300">
                <FaSearch />
              </button>
            </form>

            <div className="flex flex-col space-y-6 items-center">
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, 'home')}
                className="text-white text-lg w-full text-center py-3 border-b border-blue-700 hover:text-cyan-300"
              >
                HOME
              </a>
              <a
                href="#services"
                onClick={(e) => handleNavClick(e, 'services')}
                className="text-white text-lg w-full text-center py-3 border-b border-blue-700 hover:text-cyan-300"
              >
                SERVICES
              </a>
              <a
                href="#fleet"
                onClick={(e) => handleNavClick(e, 'fleet')}
                className="text-white text-lg w-full text-center py-3 border-b border-blue-700 hover:text-cyan-300"
              >
                FLEET
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="text-white text-lg w-full text-center py-3 border-b border-blue-700 hover:text-cyan-300"
              >
                CONTACT
              </a>
              {auth ? (
                <>
                  <button 
                    onClick={() => {
                      navigate('/profile');
                      setIsMenuOpen(false);
                    }}
                    className="text-white text-lg w-full text-center py-3 border-b border-blue-700 hover:text-cyan-300"
                  >
                    MY PROFILE
                  </button>
                  <button 
                    onClick={() => {
                      navigate('/dashboard');
                      setIsMenuOpen(false);
                    }}
                    className="text-white text-lg w-full text-center py-3 border-b border-blue-700 hover:text-cyan-300"
                  >
                    MY BOOKINGS
                  </button>
                  {auth.isAdmin && (
                    <button 
                      onClick={() => {
                        navigate('/admin/dashboard');
                        setIsMenuOpen(false);
                      }}
                      className="text-white text-lg w-full text-center py-3 border-b border-blue-700 hover:text-cyan-300"
                    >
                      ADMIN DASHBOARD
                    </button>
                  )}
                  <button 
                    onClick={handleLogout}
                    className="mt-6 flex items-center justify-center space-x-2 bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-8 rounded-full transition-all duration-300 w-3/4"
                  >
                    <FaSignOutAlt />
                    <span>LOGOUT</span>
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => {
                      navigate('/login');
                      setIsMenuOpen(false);
                    }}
                    className="mt-6 flex items-center justify-center space-x-2 bg-cyan-500 hover:bg-cyan-600 text-white font-medium py-3 px-8 rounded-full transition-all duration-300 w-3/4"
                  >
                    LOGIN
                  </button>
                  <button 
                    onClick={() => {
                      navigate('/register');
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center justify-center space-x-2 border border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 font-medium py-3 px-8 rounded-full transition-all duration-300 w-3/4"
                  >
                    SIGN UP
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default FuturistNavbar;