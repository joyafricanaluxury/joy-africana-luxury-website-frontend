import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Heart,
  User,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import { CATEGORIES } from '../data/products';
import './Navbar.css';

function Navbar({ bagCount = 0 }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileCategoriesOpen(false);
  };

  return (
    <>
      {/* 1. Top Announcement Bar */}
      <div className="announcement-bar">
        <p className="announcement-text">
          NEW COLLECTION LIVE — COMPLIMENTARY DELIVERY ON QUALIFYING ORDERS
        </p>
      </div>

      {/* 2. Sticky Minimalist Header */}
      <header className="site-header">
        <div className="container header-inner">
          {/* Brand Logo */}
          <Link to="/" className="header-logo" aria-label="Joy Africana Luxury Home">
            <img
              src="/logo_cropped_no_bg.png"
              alt="Joy Africana Luxury"
              className="logo-img"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Primary Navigation">
            <Link to="/" className="nav-link">
              Home
            </Link>

            <div
              className="nav-dropdown-wrapper"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <Link
                to="/categories"
                className="nav-link nav-link-dropdown"
                aria-expanded={dropdownOpen}
              >
                Categories
                <ChevronDown size={13} strokeWidth={1.5} />
              </Link>

              <div className={`nav-dropdown ${dropdownOpen ? 'is-open' : ''}`}>
                <Link to="/categories" className="dropdown-item dropdown-all">
                  All Categories
                </Link>
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/shop?category=${cat.slug}`}
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(false)}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link to="/shop" className="nav-link">
              Shop All
            </Link>
            <Link to="/about" className="nav-link">
              About Us
            </Link>
            <Link to="/contact" className="nav-link">
              Contact Us
            </Link>
          </nav>

          {/* Right Utility Icons */}
          <div className="header-utilities">
            <Link to="/search" className="utility-btn" aria-label="Search">
              <Search size={18} strokeWidth={1.4} />
            </Link>
            <Link to="/wishlist" className="utility-btn" aria-label="Wishlist">
              <Heart size={18} strokeWidth={1.4} />
            </Link>
            <Link
              to="/login"
              className="utility-btn utility-account"
              aria-label="Account"
            >
              <User size={18} strokeWidth={1.4} />
            </Link>
            <Link to="/bag" className="utility-btn utility-bag" aria-label="Shopping Bag">
              <ShoppingBag size={18} strokeWidth={1.4} />
              <span className="bag-badge" aria-label={`${bagCount} items in bag`}>
                {bagCount}
              </span>
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Mobile Drawer */}
      <div
        className={`mobile-drawer-backdrop ${mobileOpen ? 'is-open' : ''}`}
        onClick={closeMobile}
        aria-hidden={!mobileOpen}
      />
      <aside
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-label="Mobile Navigation"
      >
        <div className="mobile-drawer-header">
          <img
            src="/logo_cropped_no_bg.png"
            alt="Joy Africana Luxury"
            className="mobile-drawer-logo"
          />
          <button
            type="button"
            className="mobile-close-btn"
            aria-label="Close navigation menu"
            onClick={closeMobile}
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <nav className="mobile-drawer-nav">
          <Link to="/" className="mobile-nav-link" onClick={closeMobile}>
            Home
          </Link>

          <div className="mobile-nav-group">
            <button
              type="button"
              className="mobile-nav-link mobile-nav-toggle"
              onClick={() => setMobileCategoriesOpen((prev) => !prev)}
              aria-expanded={mobileCategoriesOpen}
            >
              <span>Categories</span>
              <ChevronDown
                size={15}
                strokeWidth={1.5}
                className={mobileCategoriesOpen ? 'rotate-180' : ''}
              />
            </button>
            {mobileCategoriesOpen && (
              <div className="mobile-subnav">
                <Link
                  to="/categories"
                  className="mobile-subnav-link"
                  onClick={closeMobile}
                >
                  All Categories
                </Link>
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/shop?category=${cat.slug}`}
                    className="mobile-subnav-link"
                    onClick={closeMobile}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/shop" className="mobile-nav-link" onClick={closeMobile}>
            Shop All
          </Link>
          <Link to="/about" className="mobile-nav-link" onClick={closeMobile}>
            About Us
          </Link>
          <Link to="/contact" className="mobile-nav-link" onClick={closeMobile}>
            Contact Us
          </Link>
        </nav>

        <div className="mobile-drawer-footer">
          <Link to="/login" className="mobile-account-link" onClick={closeMobile}>
            <User size={16} strokeWidth={1.5} />
            <span>Sign In / Orders</span>
          </Link>
          <Link to="/wishlist" className="mobile-account-link" onClick={closeMobile}>
            <Heart size={16} strokeWidth={1.5} />
            <span>Wishlist</span>
          </Link>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
