import { useNavigate } from 'react-router-dom';

// FeaturedSpaces component receives spacesData, 
// and hover state (isHovered, setIsHovered) from parent
const FeaturedSpaces = ({ spacesData, isHovered, setIsHovered }) => {
  const navigate = useNavigate(); // hook to programmatically navigate to another route

  return (
    <div
      className="py-5"
      // translucent white background with blur effect
      style={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)' }}
    >
      <div className="container">
        <h2 className="text-center mb-4 fw-bold">Featured Spaces</h2>

        {/* Container for the auto-sliding carousel */}
        <div
          className="position-relative overflow-hidden rounded-4"
          style={{ height: 300 }}
          onMouseEnter={() => setIsHovered(true)}  // stop animation on hover
          onMouseLeave={() => setIsHovered(false)} // resume animation on leave
        >
          <div
            className="d-flex position-absolute h-100"
            style={{
              // dynamic width based on number of items (each 400px wide)
              width: `${spacesData.length * 400}px`,
              // if hovered, pause animation; otherwise, run infinite sliding animation
              animation: isHovered ? 'none' : `slideShow ${spacesData.length * 12}s infinite linear`
            }}
          >
            {/* Duplicate spacesData with concat for infinite loop effect */}
            {spacesData.concat(spacesData).map((s, i) => (
              <div
                key={`${s.id}-${i}`} // unique key for React rendering
                className="flex-shrink-0 me-4 position-relative overflow-hidden rounded-3 shadow-lg"
                style={{
                  width: 380,
                  height: 280,
                  cursor: 'pointer',
                  transition: 'transform 0.3s, box-shadow 0.3s' // smooth hover effect
                }}
                onClick={() => navigate(`/space/${s.id}`)} // direct navigation to space details
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'scale(1.05)'; // zoom-in on hover
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.3)'; // stronger shadow on hover
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'scale(1)'; // reset zoom
                  e.currentTarget.style.boxShadow = '0 6px 12px rgba(0,0,0,0.15)'; // reset shadow
                }}
              >
                {/* Background image of the space */}
                <img src={s.image} alt={s.name} className="w-100 h-100" style={{ objectFit: 'cover' }} />

                {/* Overlay with gradient at the bottom */}
                <div
                  className="position-absolute bottom-0 w-100 p-4 text-white"
                  style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.8))' }}
                >
                  {/* Space name */}
                  <h5 className="fw-bold mb-1">{s.name}</h5>

                  {/* Space location */}
                  <p className="mb-1 opacity-90">📍 {s.location}</p>

                  {/* Rating badge + Price */}
                  <div className="d-flex justify-content-between align-items-center">
                    <span
                      className="badge text-light"
                      style={{ background: 'linear-gradient(45deg, #007bff, #00c6ff)' }}
                    >
                      ⭐ {s.rating}
                    </span>
                    <span className="fw-bold">₱{s.price}/hr</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedSpaces;
