import { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, Minus, Plus, ChevronDown } from 'lucide-react';
import { apiFetch, formatNaira, mapProductSummary, resolveImageUrl } from '../services/api';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

function resolveVariant(product, selectedColor, selectedSize) {
  const basePrice = product.fallbackPrice ?? product.price;
  const baseStock = product.defaultInStock !== false;
  const variants = product.variants;
  const vp = product.variantPrices;

  let price = basePrice;
  let inStock = baseStock;

  const keys = [];
  if (selectedColor && selectedSize) keys.push(`${selectedColor}|${selectedSize}`);
  if (selectedColor) keys.push(selectedColor);
  if (selectedSize) keys.push(selectedSize);

  for (const k of keys) {
    if (variants && variants[k]) {
      if (variants[k].price != null) price = variants[k].price;
      if (variants[k].inStock !== undefined) inStock = variants[k].inStock;
      break;
    }
    if (vp && vp[k] != null) {
      price = vp[k];
      break;
    }
  }

  return { price, inStock };
}

function ProductDetail() {
  const { slug, id } = useParams();
  const lookup = slug || id;
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart, isInWishlist, toggleWishlist } = useStore();
  const wishlisted = product ? isInWishlist(product.id) : false;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    apiFetch(`/api/products/${lookup}`)
      .then((res) => {
        if (cancelled || !res?.product) return;
        const p = res.product;
        const images = (p.defaultImages || []).map(resolveImageUrl);
        const colors = (p.colours || []).map((c) => ({
          id: c.id,
          name: c.name,
          hex: c.hex,
          image: c.imageUrl ? resolveImageUrl(c.imageUrl) : undefined,
        }));
        const sizes = (p.sizes || []).map((s) => (typeof s === 'string' ? s : s.sizeLabel));
        const sizeObjMap = {};
        (p.sizes || []).forEach((s) => {
          if (typeof s !== 'string') sizeObjMap[s.sizeLabel] = s.id;
        });

        const variantMap = {};
        (p.variants || []).forEach((v) => {
          const key =
            v.colourName && v.sizeLabel
              ? `${v.colourName}|${v.sizeLabel}`
              : v.colourName || v.sizeLabel || '';
          if (key) {
            variantMap[key] = {
              id: v.id,
              colourId: v.colourId,
              sizeId: v.sizeId,
              price: v.resolvedPrice ?? v.priceOverride ?? p.fallbackPrice,
              inStock: v.inStock,
            };
          }
        });

        setProduct({
          ...p,
          price: p.fallbackPrice,
          images,
          image: images[0] || '',
          colors,
          sizes,
          sizeObjMap,
          variants: variantMap,
          category: p.category?.name || '',
          categorySlug: p.category?.slug || '',
          subCategories: (p.subCategories || []).map((s) => s.name),
          details: p.detailsAndCare ? p.detailsAndCare.split('\n').filter(Boolean) : [],
        });
        setRelatedProducts((res.relatedProducts || []).map(mapProductSummary));
      })
      .catch(() => {
        if (!cancelled) setProduct(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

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

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [errorMsg, setErrorMsg] = useState('');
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
  const { price: activePrice, inStock: activeInStock } = resolveVariant(
    product,
    selectedColor,
    selectedSize
  );

  const handleSelectColor = (color) => {
    setSelectedColor(color.name);
    setErrorMsg('');
    if (color.image) {
      const idx = galleryImages.indexOf(color.image);
      if (idx !== -1) setActiveImgIdx(idx);
    }
  };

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
    addToCart(
      {
        ...product,
        price: activePrice,
        image: galleryImages[activeImgIdx] || product.image,
      },
      {
        quantity,
        selectedColor,
        selectedSize,
      }
    );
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
                    Size: <strong>{selectedSize || 'Select a size'}</strong>
                  </span>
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
                disabled={!activeInStock}
                onClick={handleAddToBag}
              >
                {activeInStock ? 'Add to Bag' : 'Out of Stock'}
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
    </main>
  );
}

export default ProductDetail;
