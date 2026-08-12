import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const linkClass = ({ isActive }) => (isActive ? 'active-link' : '');

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark">SP</span>
          Student Portal
        </NavLink>

        <ul className="nav-links">
          <li><NavLink to="/" end className={linkClass}>Home</NavLink></li>
          <li><NavLink to="/about" className={linkClass}>About</NavLink></li>
          <li><NavLink to="/services" className={linkClass}>Services</NavLink></li>
          <li><NavLink to="/contact" className={linkClass}>Contact</NavLink></li>
          <li><NavLink to="/students" className={linkClass}>Students</NavLink></li>
        </ul>

        <div className="nav-right">
          {user ? (
            <>
              <span className="nav-user">Signed in as {user.username}</span>
              <button className="nav-cta" onClick={handleLogout}>Log Out</button>
            </>
          ) : (
            <NavLink to="/login" className="nav-cta">Login</NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}
