import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import BookingForm from './BookingForm';
import Modal from './Modal';
import spacesData from '../data/spaces';

const SpaceDetailPage = () => {
  // Get the "id" from the URL (ex: /space/1 → id = 1)
  const { id } = useParams();
  // To redirect user programmatically
  const navigate = useNavigate();
  // State for showing success modal after booking
  const [showSuccess, setShowSuccess] = useState(false);

  // Find the space that matches the id
  const space = spacesData.find(s => s.id === parseInt(id));

  // If no space found → show 404 page
  if (!space) return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{ paddingTop: 80 }}>
      <div className="text-center">
        <h1 className="display-4">404</h1>
        <p className="fs-4 text-muted mb-4">Space not found</p>
        <Link to="/" className="btn btn-primary rounded-pill px-4">Back to Home</Link>
      </div>
    </div>
  );

  return (
    <div style={{ paddingTop: 80, background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)' }}>
      <div className="container py-5">
        {/* Back button */}
        <Link to="/" className="btn btn-outline-primary rounded-pill mb-4">← Back to Spaces</Link>
        
        <div className="row g-5">
          {/* Left Section: Space details */}
          <div className="col-lg-8">
            {/* Space Image */}
            <img 
              src={space.image} 
              alt={space.name} 
              className="w-100 rounded-4 shadow-lg mb-4" 
              style={{ height: 400, objectFit: 'cover' }} 
            />
            
            {/* Space Info Card */}
            <div className="bg-white rounded-4 shadow p-4">
              {/* Title and Rating */}
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h1 className="display-5 fw-bold mb-0">{space.name}</h1>
                <span
                  className="text-light fs-6 d-inline-flex align-items-center gap-1"
                  style={{ background: "linear-gradient(45deg,#007bff,#00c6ff)", padding: "6px 10px", borderRadius: 8 }}
                >
                  ⭐ <span>{space.rating}</span>
                </span>
              </div>

              {/* Location & Capacity */}
              <p className="text-muted fs-5 mb-3">📍 {space.location}</p>
              <p className="text-muted mb-4">Capacity: {space.capacity} people</p>

              {/* Amenities list */}
              <h4 className="fw-semibold mb-3">Amenities</h4>
              <div className="d-flex flex-wrap gap-2 mb-4">
                {space.amenities?.map(a => (
                  <span key={a} className="badge bg-primary fs-6">{a}</span>
                ))}
              </div>

              {/* Description and Price */}
              <p className="lead mb-4">{space.description}</p>
              <div className="display-4 fw-bold text-primary">₱{space.price}/hour</div>
            </div>
          </div>

          {/* Right Section: Booking Form */}
          <div className="col-lg-4">
            {/* Pass the space and success callback to BookingForm */}
            <BookingForm space={space} onBookingSuccess={() => setShowSuccess(true)} />
          </div>
        </div>
      </div>

      {/* Success Modal after booking */}
      <Modal isOpen={showSuccess} onClose={() => setShowSuccess(false)}>
        <div className="text-center">
          <div className="text-success mb-3" style={{ fontSize: '4rem' }}>✅</div>
          <h4 className="fw-bold mb-3">Booking Confirmed!</h4>
          <p className="text-muted mb-4">Your booking has been successfully confirmed</p>
          <div className="d-flex gap-2">
            {/* Close modal and continue browsing */}
            <button 
              onClick={() => setShowSuccess(false)} 
              className="btn btn-outline-secondary flex-fill"
            >
              Continue
            </button>
            {/* Close modal and redirect to bookings page */}
            <button 
              onClick={() => { setShowSuccess(false); navigate('/bookings'); }} 
              className="btn btn-primary flex-fill"
            >
              View Bookings
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default SpaceDetailPage;
