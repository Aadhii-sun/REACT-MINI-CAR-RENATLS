import { useState } from "react";
import { FaUserShield, FaCheckCircle, FaTimesCircle, FaUser, FaLock, FaCar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Login = ({ setAuth }) => {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeForm, setActiveForm] = useState("signin");
  const [error, setError] = useState("");
  const [passwordValidations, setPasswordValidations] = useState({
    length: false,
    uppercase: false,
    symbol: false,
  });
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Load users from localStorage
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("speedyrentals_users");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Special handling for password validation
    if (name === "password") {
      validatePassword(value);
    }
  };

  const toggleAdmin = () => {
    setIsAdmin(!isAdmin);
    setError("");
  };

  const switchForm = (formType) => {
    setActiveForm(formType);
    setError("");
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePassword = (password) => {
    const validations = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      symbol: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };
    setPasswordValidations(validations);
    return Object.values(validations).every(Boolean);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const { email, password } = formData;
    
    // Admin authentication
    if (isAdmin) {
      if (email === "speedyrentals@gmail.com" && password === "Car@123456789") {
        const authData = {
          email,
          name: "Admin",
          isAdmin: true,
          isAuthenticated: true,
        };
        localStorage.setItem("speedyrentals_auth", JSON.stringify(authData));
        setAuth(authData);
        navigate("/admin/dashboard");  // Changed this line to navigate to admin dashboard
        return;
      } else {
        setError("Invalid admin credentials");
        return;
      }
    }

    // User authentication
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const authData = {
        email,
        name: `${user.firstName} ${user.lastName}`,
        isAdmin: false,
        isAuthenticated: true,
      };
      localStorage.setItem("speedyrentals_auth", JSON.stringify(authData));
      setAuth(authData);
      navigate("/");
    } else {
      setError("Invalid email or password");
    }
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    const { firstName, lastName, email, password, confirmPassword } = formData;
    
    if (!firstName || !lastName) {
      setError("Please enter your full name");
      return;
    }
    
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }
    
    if (!validatePassword(password)) {
      setError("Password does not meet requirements");
      return;
    }
    
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    
    if (users.some(user => user.email === email)) {
      setError("Email already registered");
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      firstName,
      lastName,
      email,
      password,
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem("speedyrentals_users", JSON.stringify(updatedUsers));

    const authData = {
      email,
      name: `${firstName} ${lastName}`,
      isAdmin: false,
      isAuthenticated: true,
    };
    
    localStorage.setItem("speedyrentals_auth", JSON.stringify(authData));
    setAuth(authData);
    navigate("/");
  };

  const ValidationIndicator = ({ isValid, text }) => (
    <motion.li 
      className={`flex items-center ${isValid ? "text-cyan-400" : "text-blue-400"}`}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {isValid ? <FaCheckCircle className="mr-2" /> : <FaTimesCircle className="mr-2" />}
      {text}
    </motion.li>
  );

  return (
    <div className="bg-gradient-to-r from-blue-900 via-purple-900 to-blue-900 flex items-center justify-center min-h-screen p-4">
      <motion.div 
        className="bg-gray-900 p-8 rounded-2xl shadow-xl w-full max-w-md border border-blue-800 backdrop-blur-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {activeForm === "signup" ? (
          <div id="signup-form-container">
            <div className="text-center mb-6">
              <motion.div 
                className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl mx-auto mb-4 flex items-center justify-center"
                whileHover={{ rotate: 10 }}
                transition={{ type: "spring" }}
              >
                <FaCar className="w-8 h-8 text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold text-white mb-2">Create Account</h2>
              <p className="text-blue-300 text-sm">Join SpeedyRentals today</p>
            </div>

            {error && (
              <motion.div 
                className="mb-4 p-3 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {error}
              </motion.div>
            )}

            <form className="space-y-4" onSubmit={handleSignUp}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-semibold text-blue-300 mb-1">
                    First Name
                  </label>
                  <div className="relative">
                    <FaUser className="absolute left-3 top-3 text-blue-400" />
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      className="w-full pl-10 pr-3 py-2.5 bg-gray-800 border border-blue-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-white text-sm"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-semibold text-blue-300 mb-1">
                    Last Name
                  </label>
                  <div className="relative">
                    <FaUser className="absolute left-3 top-3 text-blue-400" />
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      className="w-full pl-10 pr-3 py-2.5 bg-gray-800 border border-blue-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-white text-sm"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-blue-300 mb-1">
                  Email
                </label>
                <div className="relative">
                  <FaUser className="absolute left-3 top-3 text-blue-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full pl-10 pr-3 py-2.5 bg-gray-800 border border-blue-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-white text-sm"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-blue-300 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <FaLock className="absolute left-3 top-3 text-blue-400" />
                    <input
                      type="password"
                      id="password"
                      name="password"
                      className="w-full pl-10 pr-3 py-2.5 bg-gray-800 border border-blue-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-white text-sm"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-semibold text-blue-300 mb-1">
                    Confirm
                  </label>
                  <div className="relative">
                    <FaLock className="absolute left-3 top-3 text-blue-400" />
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      className="w-full pl-10 pr-3 py-2.5 bg-gray-800 border border-blue-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-white text-sm"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gray-800/50 border border-blue-800 rounded-lg p-3 mt-2">
                <p className="text-sm text-blue-300 mb-2 font-medium">Password Requirements:</p>
                <ul className="space-y-1 text-sm">
                  <ValidationIndicator 
                    isValid={passwordValidations.length} 
                    text="Minimum 8 characters" 
                  />
                  <ValidationIndicator 
                    isValid={passwordValidations.uppercase} 
                    text="At least one uppercase letter" 
                  />
                  <ValidationIndicator 
                    isValid={passwordValidations.symbol} 
                    text="At least one special symbol" 
                  />
                </ul>
              </div>

              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-300 shadow-lg hover:shadow-cyan-500/20 mt-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Create Account
              </motion.button>
            </form>
          </div>
        ) : (
          <div id="signin-form-container">
            <div className="text-center mb-8">
              <motion.div 
                className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl mx-auto mb-4 flex items-center justify-center"
                whileHover={{ rotate: -10 }}
                transition={{ type: "spring" }}
              >
                <FaCar className="w-8 h-8 text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {isAdmin ? "Admin Portal" : "Welcome Back"}
              </h2>
              <p className="text-blue-300 text-sm">
                {isAdmin ? "Access your admin dashboard" : "Sign in to your account"}
              </p>
            </div>

            {error && (
              <motion.div 
                className="mb-4 p-3 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {error}
              </motion.div>
            )}

            <form className="space-y-5" onSubmit={handleLogin}>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-blue-300 mb-2">
                  Email
                </label>
                <div className="relative">
                  <FaUser className="absolute left-3 top-3 text-blue-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full pl-10 pr-3 py-3 bg-gray-800 border border-blue-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-white placeholder-blue-400"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-blue-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <FaLock className="absolute left-3 top-3 text-blue-400" />
                  <input
                    type="password"
                    id="password"
                    name="password"
                    className="w-full pl-10 pr-3 py-3 bg-gray-800 border border-blue-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-white placeholder-blue-400"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="admin-checkbox"
                  checked={isAdmin}
                  onChange={toggleAdmin}
                  className="w-4 h-4 text-cyan-500 bg-gray-800 border-blue-700 rounded focus:ring-cyan-500"
                />
                <label htmlFor="admin-checkbox" className="ml-2 text-sm text-blue-300 flex items-center">
                  <FaUserShield className="mr-1" /> Admin Login
                </label>
              </div>

              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-300 shadow-lg hover:shadow-cyan-500/20"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isAdmin ? "Login as Admin" : "Sign In"}
              </motion.button>
            </form>

            <p className="text-center text-blue-400 text-sm mt-8">
              Don't have an account?{" "}
              <button
                onClick={() => switchForm("signup")}
                className="text-cyan-400 hover:text-cyan-300 font-semibold"
              >
                Sign Up
              </button>
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Login;