import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { formatNaira } from '../services/api';
import { useStore } from '../context/StoreContext';
import './ProductCard.css';

function ProductCard({ product, onQuickAdd }) {
  const { isInWishlist, toggleWishlist, addToCart } = useStore();
  const wishlisted = isInWishlist(product.id);
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || null
  );

  const productPath = `/product/${product.slug || product.id}`;
  const activeColorObj = (product.colors || []).find(
    (c) => c.name === selectedColor
  );
  const displayImage = activeColorObj?.image || product.image;

  const handleQuickAdd = (options = {}) => {
    const colorName = options.color ?? selectedColor;
    const colorObj = (product.colors || []).find((c) => c.name === colorName);
    const sizeLabel = options.size ?? null;
    const sizeObj = (product.sizeObjects || []).find(
      (s) => s.label === sizeLabel
    );

    if (onQuickAdd) {
      onQuickAdd(product, options);
    } else {
      addToCart(product, {
        quantity: 1,
        selectedColor: colorName,
        selectedSize: sizeLabel,
        colourId: colorObj?.id || null,
        colourHex: colorObj?.hex || null,
        sizeId: sizeObj?.id || null,
        unitPrice: product.price,
        imageUrl: colorObj?.image || product.image,
      });
    }
  };

  const hasSizes = Array.isArray(product.sizes) && product.sizes.length > 0;
  const hasColors = Array.isArray(product.colors) && product.colors.length > 0;
  const isSoldOut = product.inStock === false;

  return (
    <article className="product-card">
      <div className="product-media">
        <Link to={productPath} className="product-image-link">
          <img
            src={displayImage}
            alt={product.name}
            className="product-image"
            loading="lazy"
          />
        </Link>
        {isSoldOut && <span className="product-sold-out-badge">Sold Out</span>}

        <button
          type="button"
          className={`wishlist-btn ${wishlisted ? 'is-active' : ''}`}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={() => toggleWishlist(product.id)}
        >
          <Heart
            size={16}
            strokeWidth={1.5}
            color={wishlisted ? '#D47A98' : 'currentColor'}
            fill={wishlisted ? '#D47A98' : 'none'}
          />
        </button>

        {!isSoldOut &&
          (hasSizes ? (
            <div className="product-hover-sizes">
              <div className="quick-size-strip" aria-label="Quick add size">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className="quick-size-btn"
                    onClick={() =>
                      handleQuickAdd({ size, color: selectedColor })
                    }
                    title={`Quick Add size ${size}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <Link to={productPath} className="view-item-link">
                View Item
              </Link>
            </div>
          ) : (
            <div className="product-hover-actions">
              <button
                type="button"
                className="quick-add-btn"
                onClick={() => handleQuickAdd({ color: selectedColor })}
              >
                Quick Add
              </button>
              <Link to={productPath} className="view-item-btn">
                View Item
              </Link>
            </div>
          ))}
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link to={productPath} className="product-name">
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
