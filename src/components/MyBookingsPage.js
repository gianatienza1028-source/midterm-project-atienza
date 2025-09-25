import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Modal from './Modal';
import { AuthContext } from '../App';

// custom hook to use auth context
const useAuth = () => useContext(AuthContext);

const MyBookingsPage = () => {
  // get bookings, cancelBooking, user from auth
  const { bookings, cancelBooking, user } = useAuth();
  // state for showing cancel modal
  const [showCancel, setShowCancel] = useState(null);
  // navigation hook
  const navigate = useNavigate();

  // if no user logged in
  if (!user) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{ paddingTop: '80px' }}>
        <div className="text-center">
          <h1 className="display-4">🔐</h1>
          <p className="fs-4 text-muted mb-4">Please log in to view bookings</p>
          <Link to="/" className="btn btn-primary rounded-pill px-4">Go to Home</Link>
        </div>
      </div>
    );
  }

  // if no bookings yet
  if (bookings.length === 0) {
    return (
      <div className="container" style={{ paddingTop: '100px' }}>
        <div className="text-center py-5">
          <div className="display-1 mb-4">📅</div>
          <h2 className="fw-bold mb-3">No bookings yet</h2>
          <p className="text-muted mb-4">Start exploring and book your first study space!</p>
          <Link to="/" className="btn btn-primary rounded-pill px-5">Browse Spaces</Link>
        </div>
      </div>
    );
  }

  // show bookings
  return (
    <div className="container" style={{ paddingTop: '100px' }}>
      <h1 className="display-5 fw-bold mb-5">My Bookings</h1>

      <div className="row g-4">
        {bookings.map(booking => (
          <div key={booking.id} className="col-12">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h5 className="fw-bold mb-2">{booking.spaceName}</h5>
                    <p className="text-muted mb-1">📍 {booking.spaceLocation}</p>
                    <p className="text-muted mb-1">📅 {booking.date} at {booking.time}</p>
                    <p className="text-muted mb-3">⏰ {booking.duration} hour{booking.duration > 1 ? 's' : ''}</p>
                    <div className="fw-bold text-primary fs-5">₱{booking.totalPrice}</div>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    <span className="badge bg-success">✅ {booking.status}</span>
                    {/* navigate to space detail */}
                    <button onClick={() => navigate(`/space/${booking.spaceId}`)} className="btn btn-outline-primary btn-sm">View Space</button>
                    {/* open cancel modal */}
                    <button onClick={() => setShowCancel(booking)} className="btn btn-outline-danger btn-sm">Cancel</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* cancel booking modal */}
      <Modal isOpen={!!showCancel} onClose={() => setShowCancel(null)}>
        <div className="text-center">
          <div className="text-danger mb-3" style={{ fontSize: '4rem' }}>❌</div>
          <h4 className="fw-bold mb-3">Cancel Booking</h4>
          <p className="text-muted mb-4">Cancel booking for {showCancel?.spaceName}?</p>
          <div className="d-flex gap-2">
            {/* keep booking */}
            <button onClick={() => setShowCancel(null)} className="btn btn-outline-secondary flex-fill">Keep</button>
            {/* confirm cancel */}
            <button onClick={() => { cancelBooking(showCancel.id); setShowCancel(null); }} className="btn btn-danger flex-fill">Cancel Booking</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default MyBookingsPage;
