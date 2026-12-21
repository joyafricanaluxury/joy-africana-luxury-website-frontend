import { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, Minus, Plus, ChevronDown } from 'lucide-react';
import {
  apiFetch,
  formatNaira,
  mapProductSummary,
  resolveImageUrl,
} from '../services/api';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

function ProductDetail() {
  const { slug, id } = useParams();
  const lookup = slug || id;
  const [product, setProduct] = useState(null);
  const [completeTheLook, setCompleteTheLook] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart, isInWishlist, toggleWishlist } = useStore();
  const wishlisted = product ? isInWishlist(product.id) : false;

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedColorId, setSelectedColorId] = useState(null);
  const [selectedSizeId, setSelectedSizeId] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [errorMsg, setErrorMsg] = useState('');
  const [openAccordion, setOpenAccordion] = useState('details');
  const touchStartX = useRef(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    apiFetch(`/api/products/${encodeURIComponent(lookup)}`)
      .then((res) => {
        if (cancelled || !res?.id) {
          if (!cancelled) setProduct(null);
          return;
        }
        const images = (res.defaultImages || []).map(resolveImageUrl);
        const colors = (res.colours || []).map((c) => ({
          id: c.id,
          name: c.name,
          hex: c.hex,
          image: c.imageUrl ? resolveImageUrl(c.imageUrl) : undefined,
        }));
        const sizes = (res.sizes || []).map((s) => ({
          id: s.id,
          label: s.label || s.sizeLabel || '',
        }));

        setProduct({
          ...res,
          price: Number(res.fallbackPrice ?? 0),
          fallbackPrice: Number(res.fallbackPrice ?? 0),
          images,
          image: images[0] || '',
          colors,
          sizes,
          variants: res.variants || [],
          category: res.category?.name || '',
          categorySlug: res.category?.slug || '',
          subCategories: res.subCategories || [],
        });

        setActiveImgIdx(0);
        setSelectedColorId(colors[0]?.id || null);
        setSelectedSizeId(null);
        setQuantity(1);
        setErrorMsg('');
      })
      .catch(() => {
        if (!cancelled) setProduct(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    apiFetch('/api/products?limit=8')
      .then((res) => {
        if (!cancelled) {
          const mapped = (res?.items || [])
            .map(mapProductSummary)
            .filter((p) => p.slug !== lookup && p.id !== lookup)
            .slice(0, 4);
          setCompleteTheLook(mapped);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [lookup]);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    const base =
      product.images && product.images.length > 0
        ? product.images
        : product.image
        ? [product.image]
        : [];
    const colorImgs = (product.colors || [])
      .map((c) => c.image)
      .filter(Boolean);
    return Array.from(new Set([...base, ...colorImgs]));
  }, [product]);

  if (loading) {
    return (
      <main className="pdp-page">
        <div
          className="container"
          style={{ textAlign: 'center', padding: '96px 16px', color: '#634D66' }}
        >
          Loading piece…
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="pdp-page">
        <div
          className="container"
          style={{ textAlign: 'center', padding: '96px 16px' }}
        >
          <h1 className="pdp-title" style={{ marginBottom: '12px' }}>
            Piece Not Found
          </h1>
          <p className="pdp-description" style={{ marginBottom: '24px' }}>
            This item may no longer be available. Explore our current collection.
          </p>
          <Link to="/shop" className="btn btn-primary">
            Explore Collection
          </Link>
        </div>
      </main>
    );
  }

  const hasColors = product.colors.length > 0;
  const hasSizes = product.sizes.length > 0;
  const selectedColorObj =
    product.colors.find((c) => c.id === selectedColorId) || null;
  const selectedSizeObj =
    product.sizes.find((s) => s.id === selectedSizeId) || null;

  const matchedVariant =
    product.variants.length > 0
      ? product.variants.find(
          (v) =>
            (v.colourId ?? null) === (selectedColorId ?? null) &&
            (v.sizeId ?? null) === (selectedSizeId ?? null)
        ) ||
        (hasSizes && !selectedSizeId
          ? product.variants.find(
              (v) => (v.colourId ?? null) === (selectedColorId ?? null)
            )
          : null)
      : null;

  const activePrice = matchedVariant
    ? Number(matchedVariant.resolvedPrice ?? product.fallbackPrice)
    : product.fallbackPrice;

  const activeInStock =
    product.variants.length > 0
      ? matchedVariant
        ? matchedVariant.inStock !== false
        : product.inStock !== false
      : product.defaultInStock !== false;

  const firstSub = product.subCategories?.[0] || null;

  const handleSelectColor = (color) => {
    setSelectedColorId(color.id);
    setErrorMsg('');
    if (color.image) {
      const idx = galleryImages.indexOf(color.image);
      if (idx !== -1) setActiveImgIdx(idx);
    }
  };

  const handleAddToBag = () => {
    if (hasSizes && !selectedSizeObj) {
      setErrorMsg('Please select a size before adding to your bag.');
      return;
    }
    if (hasColors && !selectedColorObj) {
      setErrorMsg('Please select a color before adding to your bag.');
      return;
    }
    if (!activeInStock) {
      setErrorMsg('This selection is currently out of stock.');
      return;
    }
    setErrorMsg('');
    addToCart(product, {
      quantity,
      selectedColor: selectedColorObj?.name || null,
      selectedSize: selectedSizeObj?.label || null,
      colourId: selectedColorObj?.id || null,
      colourHex: selectedColorObj?.hex || null,
      sizeId: selectedSizeObj?.id || null,
      variantId: matchedVariant?.id || null,
      unitPrice: activePrice,
      imageUrl: selectedColorObj?.image || galleryImages[activeImgIdx] || product.image,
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
                  firstSub.slug || firstSub.name
                )}`}
              >
                {firstSub.name}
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
                src={galleryImages[activeImgIdx] || product.image}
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
                  key={sub.id || sub.name}
                  to={`/shop?category=${product.categorySlug}&sub=${encodeURIComponent(
                    sub.slug || sub.name
                  )}`}
                  className="pdp-badge"
                >
                  {sub.name}
                </Link>
              ))}
            </div>

            <h1 className="pdp-title">{product.name}</h1>
            <div className="pdp-price-row">
              <p className="pdp-price">{formatNaira(activePrice)}</p>
              {!activeInStock && (
                <span className="pdp-out-badge">Out of Stock</span>
              )}
            </div>
            <p className="pdp-description">{product.description}</p>

            {/* Color Swatch Selector */}
            {hasColors && (
              <div className="pdp-option-group">
                <div className="pdp-option-header">
                  <span className="pdp-option-label">
                    Color: <strong>{selectedColorObj?.name || ''}</strong>
                  </span>
                </div>
                <div className="pdp-swatches">
                  {product.colors.map((color) => {
                    const isActive = selectedColorId === color.id;
                    return (
                      <button
                        key={color.id || color.name}
                        type="button"
                        className={`pdp-swatch ${isActive ? 'is-active' : ''}`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                        aria-label={`Select color ${color.name}`}
                        aria-pressed={isActive}
                        onClick={() => handleSelectColor(color)}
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
                    Size:{' '}
                    <strong>{selectedSizeObj?.label || 'Select a size'}</strong>
                  </span>
                </div>
                <div className="pdp-sizes">
                  {product.sizes.map((size) => (
                    <button
                      key={size.id || size.label}
                      type="button"
                      className={`pdp-size-btn ${
                        selectedSizeId === size.id ? 'is-selected' : ''
                      }`}
                      onClick={() => {
                        setSelectedSizeId(size.id);
                        setErrorMsg('');
                      }}
                    >
                      {size.label}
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
                disabled={!activeInStock}
                onClick={handleAddToBag}
              >
                {activeInStock ? 'Add to Bag' : 'Out of Stock'}
              </button>

              <button
                type="button"
                className={`pdp-wishlist-btn ${wishlisted ? 'is-active' : ''}`}
                aria-label={
                  wishlisted ? 'Remove from wishlist' : 'Save to wishlist'
                }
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
                    {product.detailsAndCare ? (
                      <p style={{ whiteSpace: 'pre-line' }}>
                        {product.detailsAndCare}
                      </p>
                    ) : isBodyGlue ? (
                      <p>
                        Skin-safe, latex-free waterproof formula engineered for
                        all-day hold without residue.
                      </p>
                    ) : (
                      <p>
                        Crafted with attention to silhouette, drape, and tactile
                        luxury. Store in your signature Joy Africana Luxury dust
                        bag or garment cover.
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
                      Doorstep delivery and store pickup available. Read our{' '}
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
        {completeTheLook.length > 0 && (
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
        )}
      </div>
    </main>
  );
}

export default ProductDetail;
