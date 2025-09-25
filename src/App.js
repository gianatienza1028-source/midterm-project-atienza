import { useState, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTopButton from './components/ScrollToTopButton';
import spacesData from './data/spaces';
import Header from './components/Header';
import HomePage from './components/Homepage';
import MyBookingsPage from './components/MyBookingsPage';
import SpaceDetailPage from './components/SpaceDetailPage';
import Modal from './components/Modal'; 

// Creation of context for users and booking data
export const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

const AuthProvider = ({ children }) => {
  // Store log-in for users
  const [user, setUser] = useState(null);
  // Store Bookings get from local storage
  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem('bookings');
    return savedBookings ? JSON.parse(savedBookings) : [];
  });

  // State for error modal
  const [errorMessage, setErrorMessage] = useState("");

  const login = (userData) => setUser(userData); // Log-in sets the user
  const logout = () => setUser(null); // Logging out clears the users

  const addBooking = (booking) => {
    // Check if user already booked the same space at the same time
    const duplicate = bookings.find(
      (b) => b.spaceId === booking.spaceId && b.date === booking.date && b.time === booking.time
    );

    if (duplicate) {
      setErrorMessage("You already booked this space at the same time.");
      return false; // Booking failed
    }

    // If no duplicate, proceed with saving
    const newBooking = { ...booking, id: Date.now(), userId: user.id };
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
    return true; // Booking successful
  };

  const cancelBooking = (bookingId) => { // Remove bookings from the local
    const updatedBookings = bookings.filter(b => b.id !== bookingId);
    setBookings(updatedBookings);
    // Save to localStorage
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
  };

  return (
    <AuthContext.Provider value={{ user, bookings, login, logout, addBooking, cancelBooking }}>
      {children}

      {/* Error Modal */}
      <Modal isOpen={!!errorMessage} onClose={() => setErrorMessage("")}>
        <div className="text-center">
          <div className="text-danger mb-3" style={{ fontSize: '3rem' }}>⚠️</div>
          <h4 className="fw-bold mb-3">Booking Error</h4>
          <p className="text-muted mb-4">{errorMessage}</p>
          <button
            className="btn btn-primary px-4"
            onClick={() => setErrorMessage("")}
          >
            OK
          </button>
        </div>
      </Modal>
    </AuthContext.Provider>
  );
};

const App = () => (
  <Router>
    <AuthProvider>
      <div style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)', minHeight: '100vh' }}>
        <style>{`
          @keyframes slideShow {
            0% { transform: translateX(0); }
            100% { transform: translateX(-${spacesData.length * 400}px); }
          }
        `}</style>
        <Header />
        <ScrollToTopButton />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/space/:id" element={<SpaceDetailPage />} />
          <Route path="/bookings" element={<MyBookingsPage />} />
        </Routes>
      </div>
    </AuthProvider>
  </Router>
);

export default App;
