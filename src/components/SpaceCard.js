import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const SpaceCard = ({ space }) => {
  const navigate = useNavigate(); 
  const [hovered, setHovered] = useState(false); // for scaling effect when hovered

  return (
    <div
      // card styling with hover animations
      className="card h-100 shadow-lg border-0 overflow-hidden"
      style={{
        borderRadius: 20, // rounded corners
        cursor: "pointer", // make it look clickable
        transform: hovered ? "scale(1.03)" : "scale(1)", // zoom in effect when hover
        boxShadow: hovered
          ? "0 12px 24px rgba(0,0,0,0.25)" // stronger shadow when hover
          : "0 6px 12px rgba(0,0,0,0.15)", // normal shadow
        transition: "transform 0.3s ease, box-shadow 0.3s ease" // smooth transition
      }}
      onClick={() => navigate(`/space/${space.id}`)} // go to space detail when clicked
      onMouseEnter={() => setHovered(true)} // enable hover effect
      onMouseLeave={() => setHovered(false)} // disable hover effect
    >
      <div className="position-relative">
        {/* space image */}
        <img
          src={space.image}
          alt={space.name}
          className="card-img-top"
          style={{ height: 220, objectFit: "cover" }} // fixed height image
        />
        {/* rating badge top right */}
        <span
          className="badge fs-6 text-light position-absolute top-0 end-0 m-3"
          style={{ background: "linear-gradient(45deg, #007bff, #00c6ff)" }}
        >
          ⭐ {space.rating}
        </span>
      </div>

      {/* card body for details */}
      <div className="card-body p-4">
        <h5 className="fw-bold mb-2">{space.name}</h5> {/* space name */}
        <p className="text-muted mb-3">📍 {space.location}</p> {/* location */}

        {/* capacity and price */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <small className="text-muted">{space.capacity} people</small>
          <div className="fw-bold text-primary fs-5">₱{space.price}/hr</div>
        </div>

        {/* show max 3 amenities only */}
        <div className="d-flex flex-wrap gap-1">
          {space.amenities?.slice(0, 3).map((a) => (
            <span key={a} className="badge bg-light text-secondary">
              {a}
            </span>
          ))}
          {/* if more than 3, show how many left */}
          {space.amenities?.length > 3 && (
            <span className="badge bg-secondary">
              +{space.amenities.length - 3} more
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpaceCard;
