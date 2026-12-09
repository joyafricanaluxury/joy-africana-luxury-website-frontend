import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {/* Brand Column */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo-link" aria-label="Joy Africana Luxury">
            <img
              src="/logo_cropped_no_bg.png"
              alt="Joy Africana Luxury"
              className="footer-logo-img"
            />
          </Link>
          <p className="footer-tagline">
            Effortless feminine luxury — curated ready-to-wear, footwear, handbags,
            fine jewelry, and styling essentials.
          </p>
          <div className="footer-socials">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="social-icon"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="social-icon"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <Link to="/contact" aria-label="Email Us" className="social-icon">
              <Mail size={17} strokeWidth={1.4} />
            </Link>
          </div>
        </div>

        {/* Shop Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Shop</h4>
          <ul className="footer-links">
            <li>
              <Link to="/shop">Shop All</Link>
            </li>
            <li>
              <Link to="/categories">Categories</Link>
            </li>
            <li>
              <Link to="/shop?sort=newest">New Arrivals</Link>
            </li>
            <li>
              <Link to="/wishlist">Wishlist</Link>
            </li>
          </ul>
        </div>

        {/* Customer Care Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Customer Care</h4>
          <ul className="footer-links">
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
            <li>
              <Link to="/faqs">FAQs</Link>
            </li>
            <li>
              <Link to="/orders">Orders</Link>
            </li>
          </ul>
        </div>

        {/* Policies Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Policies</h4>
          <ul className="footer-links">
            <li>
              <Link to="/shipping-policy">Shipping &amp; Delivery Policy</Link>
            </li>
            <li>
              <Link to="/returns-policy">Returns &amp; Exchanges Policy</Link>
            </li>
            <li>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms">Terms &amp; Conditions</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="copyright">
            &copy; {new Date().getFullYear()} Joy Africana Luxury. All rights reserved.
          </p>
          <p className="currency-note">Prices in Nigerian Naira (₦)</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
