import { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, Minus, Plus, ChevronDown, X, Ruler } from 'lucide-react';
import { PRODUCTS, formatNaira } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

function ProductDetail() {
  const { slug, id } = useParams();
  const lookup = slug || id;
  const product =
    PRODUCTS.find((p) => p.slug === lookup || p.id === lookup) || PRODUCTS[0];

  const { addToCart, isWishlisted, toggleWishlist } = useStore();
  const wishlisted = isWishlisted(product.id);

  const galleryImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || null
  );
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [errorMsg, setErrorMsg] = useState('');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState('details');
  const touchStartX = useRef(null);

  useEffect(() => {
    setActiveImgIdx(0);
    setSelectedColor(product.colors?.[0]?.name || null);
    setSelectedSize(null);
    setQuantity(1);
    setErrorMsg('');
  }, [product]);

  const hasColors = Array.isArray(product.colors) && product.colors.length > 0;
  const hasSizes = Array.isArray(product.sizes) && product.sizes.length > 0;
  const firstSub = product.subCategories?.[0] || null;

  const handleAddToBag = () => {
    if (hasSizes && !selectedSize) {
      setErrorMsg('Please select a size before adding to your bag.');
      return;
    }
    if (hasColors && !selectedColor) {
      setErrorMsg('Please select a color before adding to your bag.');
      return;
    }
    setErrorMsg('');
    addToCart(product, {
      quantity,
      selectedColor,
      selectedSize,
    });
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || galleryImages.length <= 1) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      setActiveImgIdx((prev) =>
        diff > 0
          ? (prev + 1) % galleryImages.length
          : (prev - 1 + galleryImages.length) % galleryImages.length
      );
    }
    touchStartX.current = null;
  };

  const completeTheLook = PRODUCTS.filter(
    (p) => p.categorySlug !== product.categorySlug
  ).slice(0, 4);

  const isBodyGlue = product.categorySlug === 'body-glue';

  return (
    <main className="pdp-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/shop?category=${product.categorySlug}`}>
            {product.category}
          </Link>
          {firstSub && (
            <>
              <span aria-hidden="true">/</span>
              <Link
                to={`/shop?category=${product.categorySlug}&sub=${encodeURIComponent(
                  firstSub
                )}`}
              >
                {firstSub}
              </Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="pdp-breadcrumb-current">{product.name}</span>
        </nav>

        {/* Two-Column Luxury Layout */}
        <div className="pdp-grid">
          {/* Left Column: Portrait Gallery */}
          <div className="pdp-gallery">
            <div
              className="pdp-main-frame"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <img
                src={galleryImages[activeImgIdx]}
                alt={product.name}
                className="pdp-main-image"
              />
            </div>

            {galleryImages.length > 1 && (
              <div className="pdp-thumbs">
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`pdp-thumb-btn ${
                      activeImgIdx === idx ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveImgIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img src={imgUrl} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Info & Purchase Controls */}
          <div className="pdp-info">
            <div className="pdp-badges">
              <Link
                to={`/shop?category=${product.categorySlug}`}
                className="pdp-badge"
              >
                {product.category}
              </Link>
              {product.subCategories?.map((sub) => (
                <Link
                  key={sub}
                  to={`/shop?category=${product.categorySlug}&sub=${encodeURIComponent(
                    sub
                  )}`}
                  className="pdp-badge"
                >
                  {sub}
                </Link>
              ))}
            </div>

            <h1 className="pdp-title">{product.name}</h1>
            <p className="pdp-price">{formatNaira(product.price)}</p>
            <p className="pdp-description">{product.description}</p>

            {/* Color Swatch Selector */}
            {hasColors && (
              <div className="pdp-option-group">
                <div className="pdp-option-header">
                  <span className="pdp-option-label">
                    Color: <strong>{selectedColor}</strong>
                  </span>
                </div>
                <div className="pdp-swatches">
                  {product.colors.map((color) => {
                    const isActive = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        className={`pdp-swatch ${isActive ? 'is-active' : ''}`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                        aria-label={`Select color ${color.name}`}
                        aria-pressed={isActive}
                        onClick={() => {
                          setSelectedColor(color.name);
                          setErrorMsg('');
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {hasSizes && (
              <div className="pdp-option-group">
                <div className="pdp-option-header">
                  <span className="pdp-option-label">
                    Size: <strong>{selectedSize || 'Select a size'}</strong>
                  </span>
                  <button
                    type="button"
                    className="size-guide-trigger"
                    onClick={() => setSizeGuideOpen(true)}
                  >
                    <Ruler size={13} strokeWidth={1.5} />
                    <span>Size Guide</span>
                  </button>
                </div>
                <div className="pdp-sizes">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`pdp-size-btn ${
                        selectedSize === size ? 'is-selected' : ''
                      }`}
                      onClick={() => {
                        setSelectedSize(size);
                        setErrorMsg('');
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {errorMsg && (
              <p className="pdp-error" role="alert">
                {errorMsg}
              </p>
            )}

            {/* Quantity & Primary CTAs */}
            <div className="pdp-actions">
              <div className="pdp-qty-stepper" aria-label="Quantity">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} strokeWidth={1.5} />
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} strokeWidth={1.5} />
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary pdp-add-btn"
                onClick={handleAddToBag}
              >
                Add to Bag
              </button>

              <button
                type="button"
                className={`pdp-wishlist-btn ${wishlisted ? 'is-active' : ''}`}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                onClick={() => toggleWishlist(product.id)}
              >
                <Heart
                  size={18}
                  strokeWidth={1.5}
                  color={wishlisted ? '#D47A98' : 'currentColor'}
                  fill={wishlisted ? '#D47A98' : 'none'}
                />
              </button>
            </div>

            {/* Minimalist Expandable Accordions */}
            <div className="pdp-accordions">
              <div className="pdp-accordion-item">
                <button
                  type="button"
                  className="pdp-accordion-trigger"
                  aria-expanded={openAccordion === 'details'}
                  onClick={() =>
                    setOpenAccordion(
                      openAccordion === 'details' ? null : 'details'
                    )
                  }
                >
                  <span>Product Details &amp; Care</span>
                  <ChevronDown
                    size={16}
                    className={openAccordion === 'details' ? 'rotate-180' : ''}
                  />
                </button>
                {openAccordion === 'details' && (
                  <div className="pdp-accordion-body">
                    {isBodyGlue ? (
                      <p>
                        Skin-safe, latex-free waterproof formula engineered for
                        all-day hold without residue. Apply a thin layer to
                        clean, dry skin, press fabric gently for 10 seconds, and
                        remove effortlessly with warm water or mild cleanser.
                      </p>
                    ) : (
                      <p>
                        Crafted with attention to silhouette, drape, and
                        tactile luxury. Store in your signature Joy Africana
                        Luxury dust bag or garment cover; dry clean or spot
                        clean with a soft cloth as appropriate.
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="pdp-accordion-item">
                <button
                  type="button"
                  className="pdp-accordion-trigger"
                  aria-expanded={openAccordion === 'sizing'}
                  onClick={() =>
                    setOpenAccordion(
                      openAccordion === 'sizing' ? null : 'sizing'
                    )
                  }
                >
                  <span>Sizing &amp; Fit Notes</span>
                  <ChevronDown
                    size={16}
                    className={openAccordion === 'sizing' ? 'rotate-180' : ''}
                  />
                </button>
                {openAccordion === 'sizing' && (
                  <div className="pdp-accordion-body">
                    <p>
                      {hasSizes
                        ? 'True to size with a tailored feminine cut. If you are between sizes, we recommend sizing up for a more relaxed drape.'
                        : 'Designed as a versatile one-size piece for effortless everyday and evening styling.'}
                    </p>
                  </div>
                )}
              </div>

              <div className="pdp-accordion-item">
                <button
                  type="button"
                  className="pdp-accordion-trigger"
                  aria-expanded={openAccordion === 'shipping'}
                  onClick={() =>
                    setOpenAccordion(
                      openAccordion === 'shipping' ? null : 'shipping'
                    )
                  }
                >
                  <span>Shipping &amp; Returns</span>
                  <ChevronDown
                    size={16}
                    className={openAccordion === 'shipping' ? 'rotate-180' : ''}
                  />
                </button>
                {openAccordion === 'shipping' && (
                  <div className="pdp-accordion-body">
                    <p>
                      Complimentary delivery on qualifying orders. Express
                      nationwide and international dispatch available. Read our{' '}
                      <Link to="/shipping-policy" className="pdp-inline-link">
                        Shipping Policy
                      </Link>{' '}
                      and{' '}
                      <Link to="/returns-policy" className="pdp-inline-link">
                        Returns Policy
                      </Link>
                      .
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Complete the Look Cross-Sell Section */}
        <section className="pdp-cross-sell">
          <div className="section-header">
            <span className="label-uppercase">Styled Together</span>
            <h2>Complete the Look</h2>
          </div>
          <div className="pdp-cross-sell-grid">
            {completeTheLook.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="size-modal-backdrop"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="size-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Size Guide"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="size-modal-header">
              <h2>Size Guide</h2>
              <button
                type="button"
                aria-label="Close size guide"
                onClick={() => setSizeGuideOpen(false)}
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>
            <table className="size-table">
              <thead>
                <tr>
                  <th>Size</th>
                  <th>Bust (cm)</th>
                  <th>Waist (cm)</th>
                  <th>Hips (cm)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>XS</td>
                  <td>80–84</td>
                  <td>62–66</td>
                  <td>88–92</td>
                </tr>
                <tr>
                  <td>S</td>
                  <td>85–89</td>
                  <td>67–71</td>
                  <td>93–97</td>
                </tr>
                <tr>
                  <td>M</td>
                  <td>90–94</td>
                  <td>72–76</td>
                  <td>98–102</td>
                </tr>
                <tr>
                  <td>L</td>
                  <td>95–100</td>
                  <td>77–82</td>
                  <td>103–108</td>
                </tr>
                <tr>
                  <td>XL</td>
                  <td>101–107</td>
                  <td>83–89</td>
                  <td>109–115</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </main>
  );
}

export default ProductDetail;
