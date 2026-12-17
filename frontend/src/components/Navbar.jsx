import { ArrowUpRight, LogOut, Menu, UserRound, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../context/useAuth';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const locationKey = `${location.pathname}${location.hash}`;
  const menuIsOpen = menuOpen === locationKey;
  const role = user?.role?.trim();

  async function handleLogout() {
    await logout().catch(() => {});
    navigate('/');
  }

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="STAYFLOW home">
        <span className="brand-mark">S</span>
        <span>STAYFLOW</span>
      </Link>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuIsOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuIsOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen(menuIsOpen ? '' : locationKey)}
      >
        {menuIsOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      <nav
        className={`primary-navigation${menuIsOpen ? ' is-open' : ''}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        <Link to="/rooms">Rooms</Link>
        <Link to="/#about">About</Link>
        {user && <Link to="/profile-settings">My profile</Link>}
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="header-actions">
        {user ? (
          <>
            <span className="user-greeting"><UserRound size={16} /> {user.name}</span>
            {role === 'client' && (
              <Link className="header-link" to="/my-bookings">My stays</Link>
            )}
            <Link
              className="button button-dark button-compact"
              to={role === 'client' ? '/dashboard' : '/admin'}
            >
              Dashboard
            </Link>
            <button
              className="icon-button"
              type="button"
              onClick={handleLogout}
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut size={17} />
            </button>
          </>
        ) : (
          <>
            <Link className="header-link" to="/login">Sign in</Link>
            <Link className="button button-dark button-compact" to="/register">
              Join STAYFLOW <ArrowUpRight size={15} />
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
