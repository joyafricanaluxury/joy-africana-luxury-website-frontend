import { Link } from 'react-router-dom';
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
              href="https://instagram.com/shopjoyafricana"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram @shopjoyafricana"
              className="social-icon"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://tiktok.com/@joyafricanaluxury"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok @joyafricanaluxury"
              className="social-icon"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>
            <a
              href="https://wa.me/2348119038735"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Concierge"
              className="social-icon"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>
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
              <Link to="/terms-conditions">Terms &amp; Conditions</Link>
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
