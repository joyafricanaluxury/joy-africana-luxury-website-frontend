import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { formatNaira } from '../data/products';
import './ProductCard.css';

const WISHLIST_KEY = 'jal_wishlist';

function getStoredWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function ProductCard({ product, onQuickAdd }) {
  const [wishlisted, setWishlisted] = useState(() =>
    getStoredWishlist().includes(product.id)
  );
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || null
  );

  const toggleWishlist = () => {
    const current = getStoredWishlist();
    const exists = current.includes(product.id);
    const updated = exists
      ? current.filter((id) => id !== product.id)
      : [...current, product.id];
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage quota errors
    }
    setWishlisted(!exists);
  };

  const hasSizes = Array.isArray(product.sizes) && product.sizes.length > 0;
  const hasColors = Array.isArray(product.colors) && product.colors.length > 0;

  return (
    <article className="product-card">
      <div className="product-media">
        <Link to={`/product/${product.id}`} className="product-image-link">
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
            loading="lazy"
          />
        </Link>

        <button
          type="button"
          className={`wishlist-btn ${wishlisted ? 'is-active' : ''}`}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={toggleWishlist}
        >
          <Heart
            size={16}
            strokeWidth={1.5}
            color={wishlisted ? '#D47A98' : 'currentColor'}
            fill={wishlisted ? '#D47A98' : 'none'}
          />
        </button>

        {hasSizes ? (
          <div className="product-hover-sizes">
            <div className="quick-size-strip" aria-label="Quick add size">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className="quick-size-btn"
                  onClick={() => onQuickAdd?.(product, { size, color: selectedColor })}
                  title={`Quick Add size ${size}`}
                >
                  {size}
                </button>
              ))}
            </div>
            <Link to={`/product/${product.id}`} className="view-item-link">
              View Item
            </Link>
          </div>
        ) : (
          <div className="product-hover-actions">
            <button
              type="button"
              className="quick-add-btn"
              onClick={() => onQuickAdd?.(product, { color: selectedColor })}
            >
              Quick Add
            </button>
            <Link to={`/product/${product.id}`} className="view-item-btn">
              View Item
            </Link>
          </div>
        )}
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>
        <p className="product-price">{formatNaira(product.price)}</p>

        <div className="product-swatches" aria-hidden={!hasColors}>
          {hasColors &&
            product.colors.map((color) => {
              const isActive = selectedColor === color.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  className={`swatch-dot ${isActive ? 'is-active' : ''}`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                  aria-label={`Select color ${color.name}`}
                  aria-pressed={isActive}
                  onClick={() => setSelectedColor(color.name)}
                />
              );
            })}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
