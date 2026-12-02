
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

import { headerAnimation } from '../../utils/animations';

import './Header.css';

const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'Our Coffee', path: '/our-coffee' },
  { label: 'Our Story', path: '/our-story' },
  { label: 'Offers', path: '/offers' },
  { label: 'Contact', path: '/contact' },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  // Close the mobile menu whenever the page changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Allow the user to close the menu with the Escape key.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <motion.header
      className="header"
      variants={headerAnimation}
      initial="hidden"
      animate="visible"
    >
      <div className="container header__inner">

        <Link
          to="/"
          className="header__logo"
          onClick={closeMenu}
          aria-label="Costa Coffee home"
        >
          COSTA
          <span>COFFEE</span>
        </Link>

        <nav
          id="main-navigation"
          className={`header__nav ${menuOpen ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `header__link ${isActive ? 'active' : ''}`
              }
              onClick={closeMenu}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header__actions">
          <Link
            to="/locations"
            className="header__location"
            onClick={closeMenu}
            aria-label="Find a Costa Coffee store"
          >
            <MapPin size={18} />
            <span>Find a Store</span>
          </Link>
        </div>

        <button
          type="button"
          className="header__menu-button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </motion.header>
  );
}

export default Header;
