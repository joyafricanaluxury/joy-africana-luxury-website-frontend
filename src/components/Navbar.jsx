import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  User,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useStoreBootstrap } from '../context/StoreBootstrapContext';
import './Navbar.css';

function Navbar({ bagCount = 0 }) {
  const { user, logout } = useStore();
  const { categories: CATEGORIES } = useStoreBootstrap();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileCategoriesOpen(false);
    setExpandedMobileCat(null);
  };

  return (
    <>
      {/* 1. Top Announcement Bar */}
      <div className="announcement-bar">
        <p className="announcement-text">
          NEW COLLECTION LIVE &mdash; EFFORTLESS LUXURY, DELIVERED TO YOUR DOOR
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

              <div className={`nav-dropdown nav-mega-dropdown ${dropdownOpen ? 'is-open' : ''}`}>
                <div className="mega-dropdown-header">
                  <Link
                    to="/categories"
                    className="mega-all-link"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Explore All Collections
                  </Link>
                </div>
                <div className="mega-dropdown-grid">
                  {CATEGORIES.map((cat) => (
                    <div key={cat.id} className="mega-col">
                      <Link
                        to={`/categories/${cat.slug}`}
                        className="mega-col-title"
                        onClick={() => setDropdownOpen(false)}
                      >
                        {cat.name}
                      </Link>
                      <ul className="mega-sub-list">
                        {(cat.subCategories || []).map((sub) => {
                          const subName = sub.name || sub;
                          return (
                            <li key={sub.id || subName}>
                              <Link
                                to={`/shop?category=${cat.slug}&sub=${encodeURIComponent(subName)}`}
                                className="mega-sub-link"
                                onClick={() => setDropdownOpen(false)}
                              >
                                {subName}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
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
            <button
              type="button"
              className="utility-btn"
              aria-label="Toggle search"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              <Search size={18} strokeWidth={1.4} />
            </button>
            <Link to="/wishlist" className="utility-btn" aria-label="Wishlist">
              <Heart size={18} strokeWidth={1.4} />
            </Link>
            {user ? (
              <div className="account-dropdown-wrap">
                <button
                  type="button"
                  className="utility-btn utility-account"
                  aria-label="Account menu"
                  aria-expanded={accountOpen}
                  onClick={() => setAccountOpen((prev) => !prev)}
                >
                  <User size={18} strokeWidth={1.4} />
                </button>
                {accountOpen && (
                  <div className="account-dropdown">
                    <p className="account-greeting">
                      Hello, <strong>{user.name}</strong>
                    </p>
                    <Link
                      to="/account"
                      className="account-dropdown-link"
                      onClick={() => setAccountOpen(false)}
                    >
                      My Profile
                    </Link>
                    <Link
                      to="/orders"
                      className="account-dropdown-link"
                      onClick={() => setAccountOpen(false)}
                    >
                      My Orders
                    </Link>
                    <Link
                      to="/wishlist"
                      className="account-dropdown-link"
                      onClick={() => setAccountOpen(false)}
                    >
                      Wishlist
                    </Link>
                    <button
                      type="button"
                      className="account-signout-btn"
                      onClick={() => {
                        logout();
                        setAccountOpen(false);
                      }}
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="utility-btn utility-account"
                aria-label="Account"
              >
                <User size={18} strokeWidth={1.4} />
              </Link>
            )}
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

        {/* Sleek Drop-Down Search Bar */}
        {searchOpen && (
          <div className="header-search-bar">
            <form className="container header-search-form" onSubmit={handleSearchSubmit}>
              <Search size={16} strokeWidth={1.4} className="header-search-icon" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dresses, heels, mini bags, body glue..."
                className="header-search-input"
                aria-label="Search products"
              />
              <button type="submit" className="header-search-submit">
                Search
              </button>
              <button
                type="button"
                className="header-search-close"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </form>
          </div>
        )}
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
                  className="mobile-subnav-link mobile-subnav-all"
                  onClick={closeMobile}
                >
                  All Categories
                </Link>
                {CATEGORIES.map((cat) => {
                  const isExpanded = expandedMobileCat === cat.id;
                  return (
                    <div key={cat.id} className="mobile-cat-accordion">
                      <button
                        type="button"
                        className="mobile-cat-trigger"
                        onClick={() =>
                          setExpandedMobileCat(isExpanded ? null : cat.id)
                        }
                        aria-expanded={isExpanded}
                      >
                        <span>{cat.name}</span>
                        <ChevronDown
                          size={13}
                          strokeWidth={1.5}
                          className={isExpanded ? 'rotate-180' : ''}
                        />
                      </button>
                      {isExpanded && (
                        <div className="mobile-cat-subs">
                          <Link
                            to={`/categories/${cat.slug}`}
                            className="mobile-cat-sub-link mobile-cat-view-all"
                            onClick={closeMobile}
                          >
                            View All {cat.name}
                          </Link>
                          {(cat.subCategories || []).map((sub) => {
                            const subName = sub.name || sub;
                            return (
                              <Link
                                key={sub.id || subName}
                                to={`/shop?category=${cat.slug}&sub=${encodeURIComponent(subName)}`}
                                className="mobile-cat-sub-link"
                                onClick={closeMobile}
                              >
                                {subName}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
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
          {user ? (
            <>
              <Link
                to="/account"
                className="mobile-account-link"
                onClick={closeMobile}
              >
                <User size={16} strokeWidth={1.5} />
                <span>My Profile</span>
              </Link>
              <Link
                to="/orders"
                className="mobile-account-link"
                onClick={closeMobile}
              >
                <User size={16} strokeWidth={1.5} />
                <span>Orders</span>
              </Link>
              <Link
                to="/wishlist"
                className="mobile-account-link"
                onClick={closeMobile}
              >
                <Heart size={16} strokeWidth={1.5} />
                <span>Wishlist</span>
              </Link>
              <button
                type="button"
                className="mobile-account-link"
                onClick={() => {
                  logout();
                  closeMobile();
                }}
              >
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="mobile-account-link"
                onClick={closeMobile}
              >
                <User size={16} strokeWidth={1.5} />
                <span>Sign In / Register</span>
              </Link>
              <Link
                to="/wishlist"
                className="mobile-account-link"
                onClick={closeMobile}
              >
                <Heart size={16} strokeWidth={1.5} />
                <span>Wishlist</span>
              </Link>
            </>
          )}
        </div>
      </aside>
    </>
  );
}

export default Navbar;
