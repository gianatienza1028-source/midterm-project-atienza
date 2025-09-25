import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../App'; 

// shortcut hook for auth context
const useAuth = () => useContext(AuthContext);

const Header = () => {
  const { user, login, logout } = useAuth();
  
  return (
    // navbar fixed at top with blur + shadow
    <nav 
      className="navbar navbar-expand-lg fixed-top" 
      style={{ 
        background: "rgba(0,0,0,0.6)", 
        backdropFilter: "blur(10px)", 
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)" 
      }}
    >
      <div className="container d-flex justify-content-between align-items-center">
        {/* brand / logo */}
        <Link to="/" className="navbar-brand text-white fw-bold fs-3">The Study Lounge</Link>

        {/* nav links + auth buttons */}
        <div className="d-flex align-items-center gap-3">
          {/* home link */}
          <Link to="/" className="text-white text-decoration-none fw-semibold">Home</Link>

          {/* if user is logged in */}
          {user ? (
            <>
              {/* bookings page link */}
              <Link to="/bookings" className="text-white text-decoration-none fw-semibold">My Bookings</Link>
              
              {/* green bubble username */}
              <span 
                className="fw-semibold px-3 py-1 rounded-pill text-white" 
                style={{ backgroundColor: "#28a745" }}
              >
                {user.name}
              </span>

              {/* logout button */}
              <button onClick={logout} className="btn btn-outline-light btn-sm">Logout</button>
            </>
          ) : (
            // if user not logged in show login
            <button 
              onClick={() => login({ id: 1, name: "Allan Kaya", email: "allan@example.com" })} 
              className="btn btn-light fw-semibold"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Header;
