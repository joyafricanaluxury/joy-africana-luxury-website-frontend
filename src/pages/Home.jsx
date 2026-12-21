import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import { useStoreBootstrap } from '../context/StoreBootstrapContext';
import { apiFetch, mapProductSummary } from '../services/api';
import './Home.css';

function Home({ onQuickAdd }) {
  const { categories: liveCategories } = useStoreBootstrap();
  const [newArrivals, setNewArrivals] = useState([]);
  const [completeTheLook, setCompleteTheLook] = useState([]);
  const [email, setEmail] = useState('');
  const [submittingNewsletter, setSubmittingNewsletter] = useState(false);
  const [newsletterMessage, setNewsletterMessage] = useState('');
  const [newsletterError, setNewsletterError] = useState('');

  const [slidesPerView, setSlidesPerView] = useState(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  });
  const totalCategories = liveCategories.length;
  const shouldLoop = totalCategories > slidesPerView;
  const CLONE_COUNT = shouldLoop ? Math.min(3, totalCategories) : 0;
  const extendedSlides =
    totalCategories > 0
      ? shouldLoop
        ? [
            ...liveCategories.slice(-CLONE_COUNT),
            ...liveCategories,
            ...liveCategories.slice(0, CLONE_COUNT),
          ]
        : liveCategories
      : [];

  const [trackIndex, setTrackIndex] = useState(CLONE_COUNT);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isAutoPaused, setIsAutoPaused] = useState(false);

  useEffect(() => {
    setIsTransitioning(false);
    setTrackIndex(CLONE_COUNT);
  }, [CLONE_COUNT]);
  const touchStartX = useRef(null);

  useEffect(() => {
    let cancelled = false;
    apiFetch('/api/products?newArrival=true&limit=8')
      .then((res) => {
        if (!cancelled) {
          setNewArrivals((res?.items || []).map(mapProductSummary));
        }
      })
      .catch(() => {});

    apiFetch('/api/products?featured=true&limit=8')
      .then((res) => {
        if (!cancelled) {
          setCompleteTheLook((res?.items || []).map(mapProductSummary).slice(0, 4));
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setSlidesPerView(1);
      else if (window.innerWidth < 1024) setSlidesPerView(2);
      else setSlidesPerView(3);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const stepSlide = (delta) => {
    if (!shouldLoop) return;
    setIsTransitioning(true);
    setTrackIndex((prev) => {
      const next = prev + delta;
      if (next > CLONE_COUNT + totalCategories) return CLONE_COUNT + 1;
      if (next < 0) return CLONE_COUNT + totalCategories - 1;
      return next;
    });
  };

  useEffect(() => {
    if (isAutoPaused || !shouldLoop) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setIsTransitioning(true);
      setTrackIndex((prev) =>
        prev >= CLONE_COUNT + totalCategories ? CLONE_COUNT + 1 : prev + 1
      );
    }, 4500);
    return () => clearInterval(timer);
  }, [isAutoPaused, shouldLoop, CLONE_COUNT, totalCategories]);

  // Fallback reset if transitionend is skipped (e.g. tab switch or rapid clicks)
  useEffect(() => {
    if (!shouldLoop) return;
    if (
      trackIndex >= CLONE_COUNT + totalCategories ||
      trackIndex < CLONE_COUNT
    ) {
      const fallback = setTimeout(() => {
        setIsTransitioning(false);
        setTrackIndex((prev) => {
          if (prev >= CLONE_COUNT + totalCategories) {
            return prev - totalCategories;
          }
          if (prev < CLONE_COUNT) {
            return prev + totalCategories;
          }
          return prev;
        });
      }, 600);
      return () => clearTimeout(fallback);
    }
  }, [trackIndex, shouldLoop, CLONE_COUNT, totalCategories]);

  const handleTransitionEnd = () => {
    if (!shouldLoop) return;
    if (trackIndex >= CLONE_COUNT + totalCategories) {
      setIsTransitioning(false);
      setTrackIndex((prev) => prev - totalCategories);
    } else if (trackIndex < CLONE_COUNT) {
      setIsTransitioning(false);
      setTrackIndex((prev) => prev + totalCategories);
    }
  };

  const handleTouchStart = (e) => {
    if (!shouldLoop) return;
    setIsAutoPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (!shouldLoop || touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      stepSlide(diff > 0 ? 1 : -1);
    }
    touchStartX.current = null;
  };

  const realIndex =
    totalCategories > 0
      ? (((trackIndex - CLONE_COUNT) % totalCategories) + totalCategories) %
        totalCategories
      : 0;

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterMessage('');
      setNewsletterError('Please enter a valid email address.');
      return;
    }

    setNewsletterError('');
    setNewsletterMessage('');
    setSubmittingNewsletter(true);
    try {
      const res = await apiFetch('/api/newsletter/subscribe', {
        method: 'POST',
        body: JSON.stringify({ email: trimmed }),
      });
      setEmail('');
      setNewsletterMessage(
        res?.message || 'Thank you for subscribing to Joy Africana Luxury.'
      );
    } catch (err) {
      setNewsletterError(
        err.message || 'Unable to subscribe right now. Please try again.'
      );
    } finally {
      setSubmittingNewsletter(false);
    }
  };

  return (
    <main className="home-page">
      {/* 3. Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="label-uppercase hero-eyebrow">
              Joy Africana Luxury
            </span>
            <h1 className="hero-title">Effortless Luxury, Styled for You</h1>
            <p className="hero-subtitle">
              A curated house of feminine silhouettes, sculpted footwear, structured
              handbags, fine jewelry, and couture styling essentials designed for
              timeless poise.
            </p>
            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary">
                Shop New Arrivals
              </Link>
              <Link to="/categories" className="btn btn-outline">
                Explore Categories
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                src="/hero.webp"
                alt="Joy Africana Luxury Editorial"
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Shop by Category */}
      <section className="section-block">
        <div className="container">
          <div className="section-header">
            <span className="label-uppercase">Curated Departments</span>
            <h2>Shop by Category</h2>
          </div>

          {/* Seamless Infinite Category Slideshow (All Viewports) */}
          <div
            className="categories-slideshow"
            onMouseEnter={() => setIsAutoPaused(true)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="slideshow-viewport">
              <div
                className="slideshow-track"
                style={{
                  transform: `translateX(-${(trackIndex * 100) / slidesPerView}%)`,
                  transition: isTransitioning
                    ? 'transform 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                    : 'none',
                }}
                onTransitionEnd={handleTransitionEnd}
              >
                {extendedSlides.length === 0 ? (
                  <p
                    style={{
                      width: '100%',
                      textAlign: 'center',
                      color: '#634D66',
                      fontSize: '14px',
                      padding: '48px 16px',
                    }}
                  >
                    No collections available right now. Check back soon.
                  </p>
                ) : (
                  extendedSlides.map((category, idx) => (
                    <div key={`${category.id}-${idx}`} className="slideshow-slide">
                      <CategoryCard category={category} />
                    </div>
                  ))
                )}
              </div>

              {shouldLoop && (
                <>
                  <button
                    type="button"
                    className="slideshow-arrow slideshow-prev"
                    aria-label="Previous category"
                    onClick={() => {
                      setIsAutoPaused(true);
                      stepSlide(-1);
                    }}
                  >
                    <ChevronLeft size={18} strokeWidth={1.4} />
                  </button>
                  <button
                    type="button"
                    className="slideshow-arrow slideshow-next"
                    aria-label="Next category"
                    onClick={() => {
                      setIsAutoPaused(true);
                      stepSlide(1);
                    }}
                  >
                    <ChevronRight size={18} strokeWidth={1.4} />
                  </button>
                </>
              )}
            </div>

            {shouldLoop && totalCategories > 0 && (
              <div className="slideshow-indicator">
                <span className="slideshow-counter">
                  {String(realIndex + 1).padStart(2, '0')} /{' '}
                  {String(totalCategories).padStart(2, '0')}
                </span>
                <div className="slideshow-progress-track">
                  <div
                    className="slideshow-progress-fill"
                    style={{
                      width: `${((realIndex + 1) / totalCategories) * 100}%`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. New Arrivals Grid */}
      <section className="section-block section-alabaster">
        <div className="container">
          <div className="section-header">
            <span className="label-uppercase">Just Landed</span>
            <h2>New Arrivals</h2>
          </div>

          <div className="products-grid">
            {newArrivals.length === 0 ? (
              <p
                style={{
                  gridColumn: '1 / -1',
                  textAlign: 'center',
                  color: '#634D66',
                  fontSize: '14px',
                  padding: '40px 16px',
                }}
              >
                No new arrivals available right now. Check back soon.
              </p>
            ) : (
              newArrivals.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickAdd={onQuickAdd}
                />
              ))
            )}
          </div>

          <div className="section-cta-wrap">
            <Link to="/shop" className="btn btn-outline">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* 6. The Signature Edit (Full-Width Editorial Campaign Banner) */}
      <section className="campaign-banner">
        <img
          src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1800&q=85"
          alt="Dressed to Turn Heads — Joy Africana Luxury"
          className="campaign-banner-img"
          loading="lazy"
        />
        <div className="campaign-banner-scrim" aria-hidden="true" />
        <div className="container campaign-banner-content">
          <div className="campaign-banner-text">
            <h2 className="campaign-banner-title">Dressed to Turn Heads</h2>
            <p className="campaign-banner-subcopy">
              Find everything from statement silhouettes to the little luxuries
              and finishing touches made for your wardrobe.
            </p>
            <Link to="/shop" className="campaign-banner-link">
              SHOP THE EDIT
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Complete the Look / Best Sellers */}
      <section className="section-block section-alabaster">
        <div className="container">
          <div className="section-header">
            <span className="label-uppercase">Curated Pairing</span>
            <h2>Complete the Look</h2>
          </div>

          <div className="products-grid">
            {completeTheLook.length === 0 ? (
              <p
                style={{
                  gridColumn: '1 / -1',
                  textAlign: 'center',
                  color: '#634D66',
                  fontSize: '14px',
                  padding: '40px 16px',
                }}
              >
                No featured pieces available right now. Check back soon.
              </p>
            ) : (
              completeTheLook.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickAdd={onQuickAdd}
                />
              ))
            )}
          </div>
        </div>
      </section>

      {/* 9. VIP Inner Circle (Newsletter) */}
      <section className="newsletter-section">
        <div className="container newsletter-inner">
          <span className="label-uppercase">VIP Inner Circle</span>
          <h2 className="newsletter-title">First Access to New Drops</h2>
          <p className="newsletter-copy">
            Join the Joy Africana Luxury list for private collection previews,
            restock alerts, and styling notes.
          </p>

          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address"
              className="newsletter-input"
              disabled={submittingNewsletter}
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submittingNewsletter}
            >
              {submittingNewsletter ? 'Subscribing…' : 'Subscribe'}
            </button>
          </form>

          {newsletterMessage && (
            <p className="newsletter-success" role="status">
              {newsletterMessage}
            </p>
          )}
          {newsletterError && (
            <p
              role="alert"
              style={{
                marginTop: '10px',
                fontSize: '13px',
                color: '#9e2a4b',
              }}
            >
              {newsletterError}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Home;
