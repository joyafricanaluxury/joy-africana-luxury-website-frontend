import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { apiFetch, getCustomerToken, mapProductSummary } from '../services/api';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import './Wishlist.css';

function Wishlist() {
  const { wishlist, clearWishlist } = useStore();
  const [savedProducts, setSavedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    if (getCustomerToken()) {
      apiFetch('/api/account/wishlist')
        .then((res) => {
          if (!cancelled) {
            setSavedProducts((res?.items || []).map(mapProductSummary));
          }
        })
        .catch(() => {})
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    } else if (wishlist.length > 0) {
      apiFetch('/api/products?limit=50')
        .then((res) => {
          if (!cancelled) {
            const all = (res?.items || []).map(mapProductSummary);
            setSavedProducts(all.filter((p) => wishlist.includes(p.id)));
          }
        })
        .catch(() => {})
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    } else {
      setSavedProducts([]);
      setLoading(false);
    }
    return () => {
      cancelled = true;
    };
  }, [wishlist]);

  return (
    <main className="wishlist-page">
      <header className="wishlist-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Wishlist</span>
          </nav>
          <h1 className="wishlist-title">Your Saved Pieces</h1>
          <p className="wishlist-count">
            {savedProducts.length}{' '}
            {savedProducts.length === 1 ? 'Saved Item' : 'Saved Items'}
          </p>
        </div>
      </header>

      <div className="container wishlist-body">
        {loading ? (
          <p style={{ textAlign: 'center', color: '#634D66', padding: '48px 16px' }}>
            Loading your saved pieces…
          </p>
        ) : savedProducts.length === 0 ? (
          <div className="wishlist-empty-state">
            <Heart size={32} strokeWidth={1.2} className="wishlist-empty-icon" />
            <h2 className="wishlist-empty-title">
              Your wishlist is currently empty
            </h2>
            <p className="wishlist-empty-copy">
              Save your favorite silhouettes, heels, bags, and styling essentials
              to revisit them anytime.
            </p>
            <Link to="/shop" className="btn btn-primary">
              Explore New Arrivals
            </Link>
          </div>
        ) : (
          <>
            <div className="wishlist-toolbar">
              <button
                type="button"
                className="clear-wishlist-btn"
                onClick={clearWishlist}
              >
                Clear Wishlist
              </button>
            </div>
            <div className="wishlist-grid">
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default Wishlist;
