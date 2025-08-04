// App.js
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import Login from './login/Login';
import UserHome from './user/UserHome';
import UserDashboard from './user/UserDashboard';
import UserProfile from './user/UserProfile';
import AdminDashboard from './admin/AdminDashboard';
import AdminHeader from './admin/AdminHeader';
import CarDetails from './user/CarDetails';

function App() {
  const [auth, setAuth] = useState(() => {
    const savedAuth = localStorage.getItem('speedyrentals_auth');
    return savedAuth ? JSON.parse(savedAuth) : null;
  });

  // Add this function to handle authentication state updates
  const updateAuth = (newAuth) => {
    setAuth(newAuth);
    if (newAuth) {
      localStorage.setItem('speedyrentals_auth', JSON.stringify(newAuth));
    } else {
      localStorage.removeItem('speedyrentals_auth');
    }
  };

  return (
    <BookingProvider>
      <Router>
        {auth?.isAdmin && <AdminHeader auth={auth} setAuth={updateAuth} />}
        <Routes>
          <Route 
            path="/login" 
            element={auth ? 
              <Navigate to={auth.isAdmin ? "/admin/dashboard" : "/"} replace /> : 
              <Login setAuth={updateAuth} />} 
          />
          <Route 
            path="/" 
            element={
              auth ? (
                auth.isAdmin ? 
                  <Navigate to="/admin/dashboard" replace /> : 
                  <UserHome auth={auth} setAuth={updateAuth} />
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
          <Route 
            path="/cars/:id" 
            element={
              auth ? (
                auth.isAdmin ? 
                  <Navigate to="/admin/dashboard" replace /> : 
                  <CarDetails auth={auth} setAuth={updateAuth} />
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              auth ? (
                auth.isAdmin ? 
                  <Navigate to="/admin/dashboard" replace /> : 
                  <UserDashboard auth={auth} setAuth={updateAuth} />
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
          <Route 
            path="/profile" 
            element={
              auth ? (
                auth.isAdmin ? 
                  <Navigate to="/admin/dashboard" replace /> : 
                  <UserProfile auth={auth} setAuth={updateAuth} />
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />
          <Route 
            path="/admin/dashboard" 
            element={
              auth?.isAdmin ? 
                <AdminDashboard auth={auth} setAuth={updateAuth} /> : 
                <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="*" 
            element={
              <Navigate to={auth ? (auth.isAdmin ? "/admin/dashboard" : "/") : "/login"} replace />
            } 
          />
        </Routes>
      </Router>
    </BookingProvider>
  );
}

export default App;