
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';

import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer__main">

          {/* BRAND */}
          <div className="footer__brand">
            <Link
              to="/"
              className="footer__logo"
              aria-label="Costa Coffee home"
            >
              COSTA
              <span>COFFEE</span>
            </Link>

            <p>
              Bringing people together over great coffee.
              Wherever life takes you.
            </p>
          </div>

          {/* EXPLORE */}
          <nav className="footer__column" aria-label="Explore">
            <h3>Explore</h3>

            <Link to="/menu">Our Menu</Link>
            <Link to="/our-coffee">Our Coffee</Link>
            <Link to="/our-story">Our Story</Link>
            <Link to="/offers">Offers</Link>
          </nav>

          {/* DISCOVER */}
          <nav className="footer__column" aria-label="Discover">
            <h3>Discover</h3>

            <Link to="/locations">Find a Store</Link>
            <Link to="/contact">Contact Us</Link>
          </nav>

          {/* SOCIAL MEDIA */}
          <div className="footer__column">
            <h3>Follow Us</h3>

            <a
              href="https://www.instagram.com/costacoffee/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Costa Coffee on Instagram"
            >
              <FaInstagram size={17} />
              Instagram
            </a>

            <a
              href="https://www.facebook.com/CostaCoffee/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Costa Coffee on Facebook"
            >
              <FaFacebookF size={17} />
              Facebook
            </a>
          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} Costa Coffee. Concept website.
          </p>

          <Link to="/locations">
            <MapPin size={15} />
            Find your nearest Costa
          </Link>
        </div>

      </div>
    </footer>
  );
}

export default Footer;