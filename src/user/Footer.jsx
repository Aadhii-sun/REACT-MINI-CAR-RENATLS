// Footer Component (FuturistFooter.js)
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const FuturistFooter = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-cyan-400">SPEEDYRENTALS</h3>
            <p className="text-gray-300">
              Premium vehicle rentals for the modern traveler. Experience luxury and performance like never before.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <FaFacebook className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <FaTwitter className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <FaInstagram className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <FaLinkedin className="text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-cyan-400 transition-colors">Home</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-cyan-400 transition-colors">Services</a></li>
              <li><a href="#fleet" className="text-gray-300 hover:text-cyan-400 transition-colors">Our Fleet</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-cyan-400 transition-colors">Contact</a></li>
              <li><a href="/terms" className="text-gray-300 hover:text-cyan-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Vehicle Types */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Vehicle Types</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Luxury Cars</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Sports Cars</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">SUVs</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Electric Vehicles</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Exotic Collection</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-cyan-400 mt-1" />
                <span className="text-gray-300">123 Premium Avenue, Luxury City, LC 10001</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="text-cyan-400" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-cyan-400" />
                <span className="text-gray-300">info@speedyrentals.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} SPEEDYRENTALS. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="/privacy" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors">Privacy Policy</a>
              <a href="/terms" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors">Terms of Service</a>
              <a href="/sitemap" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FuturistFooter;