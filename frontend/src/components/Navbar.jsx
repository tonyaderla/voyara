import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar({ favoritesCount = 0, currentUser = null, onOpenAuth, onSignOut }) {
  return (
    <header className="navbar">
      <div className="navbar-container">
        
        {/* LOGO */}
        <Link to="/" className="navbar-logo">
          ✈️ Voyara<span className="logo-dot">.</span>
        </Link>

        {/* NAVIGATION LINKS */}
        <nav className="navbar-links">
          <NavLink to="/" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/explore" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>
            Explore
          </NavLink>
          <NavLink to="/trips" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>
            Itinerary Planner
          </NavLink>
          <NavLink to="/bookings" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>
            My Bookings
          </NavLink>
          <NavLink to="/saved" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>
            Saved
          </NavLink>
        </nav>

        {/* ACTIONS */}
        <div className="navbar-actions">
          {/* LIVE FAVORITES LINK WITH BADGE */}
          <Link to="/saved" className="navbar-fav-btn" title="View Saved Favorites">
            <span className="fav-icon">♥</span>
            <span className="fav-label">Saved</span>
            {favoritesCount > 0 && (
              <span className="fav-count-badge">{favoritesCount}</span>
            )}
          </Link>

          {/* 💡 USER AUTHENTICATION ACTIONS */}
          {currentUser ? (
            <div className="navbar-user-profile">
              <div className="navbar-avatar" title={currentUser.email}>
                {currentUser.fullName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .substring(0, 2)
                  .toUpperCase()}
              </div>
              <span className="navbar-username">{currentUser.fullName}</span>
              <button className="navbar-signout-btn" onClick={onSignOut} title="Sign Out">
                Sign Out
              </button>
            </div>
          ) : (
            <>
              <button className="btn-secondary" onClick={() => onOpenAuth('signin')}>
                Sign In
              </button>
              <button className="btn-primary" onClick={() => onOpenAuth('signup')}>
                Get Started
              </button>
            </>
          )}
        </div>

      </div>
    </header>
  );
}

export default Navbar;