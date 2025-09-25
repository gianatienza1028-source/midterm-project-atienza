import { useState, useContext } from 'react';
import { AuthContext } from '../App';

// Custom hook to use authentication context
const useAuth = () => useContext(AuthContext);

const BookingForm = ({ space, onBookingSuccess }) => {
  const { user, addBooking, login } = useAuth(); // get user, booking, and login functions from AuthContext

  // Local state for form inputs
  const [formData, setFormData] = useState({ date: '', time: '', duration: '1' });
  const [isSubmitting, setIsSubmitting] = useState(false); // loading state for button
  const [showLoginModal, setShowLoginModal] = useState(false); // controls login modal visibility

  // Handle booking form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // If user is not logged in, show login modal instead of booking
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    setIsSubmitting(true); // show processing state

    // Construct booking object
    const booking = {
      spaceId: space.id,
      spaceName: space.name,
      spaceLocation: space.location,
      ...formData,
      duration: parseInt(formData.duration),
      totalPrice: space.price * parseInt(formData.duration),
      status: 'confirmed'
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check if booking was successful before showing success modal
    const success = addBooking(booking);
    setIsSubmitting(false);

    if (success) {
      onBookingSuccess(); // Only call this if booking was successful
    }
    // If not successful, the error modal will already be shown by AuthProvider
  };

  return (
    <>
      {/* Booking card (sticky to the side when scrolling) */}
      <div className="card border-0 shadow-lg sticky-top" style={{ top: '100px' }}>
        <div className="card-body p-4">
          <h5 className="mb-4">Book This Space</h5>

          {/* Booking Form */}
          <form onSubmit={handleSubmit}>
            {/* Date Picker */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Date</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                min={new Date().toISOString().split('T')[0]} // prevent past dates
                required
                className="form-control"
              />
            </div>

            {/* Time Picker */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Time</label>
              <select
                value={formData.time}
                onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                required
                className="form-select"
              >
                <option value="">Select time</option>
                {/* Generate timeslots from 8 AM - 7 PM */}
                {Array.from({ length: 12 }, (_, i) => i + 8).map(hour => (
                  <option key={hour} value={`${hour}:00`}>
                    {hour}:00 - {hour + 1}:00
                  </option>
                ))}
              </select>
            </div>

            {/* Duration Picker */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Duration</label>
              <select
                value={formData.duration}
                onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                className="form-select"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map(h => (
                  <option key={h} value={h}>{h} hour{h > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>

            {/* Total Cost Display */}
            <div className="bg-light rounded p-3 mb-4">
              <div className="d-flex justify-content-between align-items-center">
                <span className="fw-semibold">Total Cost:</span>
                <span className="fs-4 fw-bold text-primary">
                  ₱{space.price * parseInt(formData.duration)}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !formData.date || !formData.time}
              className="btn btn-primary w-100 btn-lg rounded-pill"
            >
              {isSubmitting ? '⏳ Processing...' : '✅ Confirm Booking'}
            </button>
          </form>
        </div>
      </div>

      {/* Login Modal (if user not logged in) */}
      {showLoginModal && (
        <div
          className="modal d-block"
          style={{ background: 'rgba(0,0,0,0.6)' }}
          onClick={() => setShowLoginModal(false)}
        >
          <div
            className="modal-dialog modal-dialog-centered"
            onClick={e => e.stopPropagation()} // prevent closing when clicking inside modal
          >
            <div className="modal-content border-0 shadow-lg rounded-4">
              <div className="modal-body p-5 text-center">
                <div className="text-danger mb-3" style={{ fontSize: '4rem' }}>🔐</div>
                <h4 className="fw-bold mb-3">Can't Make a Booking</h4>
                <p className="text-muted mb-4">Log in first to proceed with your booking</p>
                <div className="d-flex gap-2">
                  {/* Cancel button */}
                  <button
                    onClick={() => setShowLoginModal(false)}
                    className="btn btn-outline-secondary flex-fill"
                  >
                    Cancel
                  </button>

                  {/* Quick Login for demo */}
                  <button
                    onClick={() => {
                      login({ id: 1, name: 'Allan Kaya', email: 'allan@gmail.com' });
                      setShowLoginModal(false);
                    }}
                    className="btn btn-primary flex-fill"
                  >
                    Login
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BookingForm;
