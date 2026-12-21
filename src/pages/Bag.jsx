import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, AlertCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { apiFetch, formatNaira } from '../services/api';
import './Bag.css';

function Bag() {
  const {
    cart,
    cartCount,
    subtotal,
    updateCartQuantity: updateQuantity,
    removeFromCart,
    syncCartFromValidation,
    bagBannerAlert,
  } = useStore();

  useEffect(() => {
    if (cart.length === 0) return;
    let cancelled = false;
    apiFetch('/api/cart/validate', {
      method: 'POST',
      body: JSON.stringify({
        items: cart.map((i) => ({
          productId: i.productId || i.id,
          colourId: i.colourId ?? null,
          sizeId: i.sizeId ?? null,
          quantity: i.quantity,
        })),
      }),
    })
      .then((res) => {
        if (!cancelled && res?.items) {
          syncCartFromValidation(res.items);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [cart.length]);

  const hasOutOfStock = cart.some((item) => item.inStock === false);

  return (
    <main className="bag-page">
      <header className="bag-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Shopping Bag</span>
          </nav>
          <h1 className="bag-title">Your Shopping Bag</h1>
          <p className="bag-count">
            {cartCount} {cartCount === 1 ? 'piece' : 'pieces'}
          </p>
        </div>
      </header>

      <div className="container bag-body">
        {cart.length === 0 ? (
          <div className="bag-empty-state">
            <ShoppingBag size={32} strokeWidth={1.4} className="bag-empty-icon" />
            <h2 className="bag-empty-title">Oh, Queen!</h2>
            <p
              style={{
                fontSize: '18px',
                color: '#261129',
                marginBottom: '10px',
              }}
            >
              Your luxury edit awaits.
            </p>
            <p className="bag-empty-copy">
              Your bag is feeling a little lonely. Discover beautiful pieces made
              to elevate your style.
            </p>
            <Link to="/shop" className="btn btn-primary">
              DISCOVER YOUR NEXT LOVE
            </Link>
          </div>
        ) : (
          <div className="bag-layout">
            {/* Left Column: Bag Items List */}
            <div className="bag-items-col">
              {(hasOutOfStock || bagBannerAlert) && (
                <div
                  role="alert"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 16px',
                    marginBottom: '16px',
                    backgroundColor: '#F9EFF4',
                    border: '1px solid #D47A98',
                    color: '#261129',
                    fontSize: '13px',
                  }}
                >
                  <AlertCircle size={16} color="#D47A98" />
                  <span>
                    {bagBannerAlert ||
                      'One or more items in your bag are currently out of stock. Please remove unavailable items to proceed to checkout.'}
                  </span>
                </div>
              )}
              <div className="bag-items-list">
                {cart.map((item, idx) => (
                  <article
                    key={`${item.id}-${item.selectedColor || ''}-${
                      item.selectedSize || ''
                    }`}
                    className="bag-item-row"
                  >
                    <Link
                      to={`/product/${item.slug || item.id}`}
                      className="bag-item-thumb"
                    >
                      <img src={item.image} alt={item.name} />
                    </Link>

                    <div className="bag-item-details">
                      <div className="bag-item-top">
                        <div className="bag-item-info">
                          <span className="bag-item-cat">{item.category}</span>
                          <Link
                            to={`/product/${item.slug || item.id}`}
                            className="bag-item-name"
                          >
                            {item.name}
                          </Link>
                          {(item.selectedColor || item.selectedSize) && (
                            <p className="bag-item-variants">
                              {item.selectedColor && (
                                <span>Color: {item.selectedColor}</span>
                              )}
                              {item.selectedColor && item.selectedSize && (
                                <span> &middot; </span>
                              )}
                              {item.selectedSize && (
                                <span>Size: {item.selectedSize}</span>
                              )}
                            </p>
                          )}
                          <p className="bag-item-unit-price">
                            {formatNaira(item.unitPrice ?? item.price)}
                          </p>
                          {item.inStock === false && (
                            <span
                              style={{
                                display: 'inline-block',
                                marginTop: '6px',
                                padding: '3px 8px',
                                fontSize: '11px',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                                backgroundColor: '#F9EFF4',
                                border: '1px solid #D47A98',
                                color: '#9e2a4b',
                              }}
                            >
                              Out of Stock
                            </span>
                          )}
                        </div>

                        <p className="bag-item-subtotal">
                          {formatNaira(
                            (item.unitPrice ?? item.price) * item.quantity
                          )}
                        </p>
                      </div>

                      <div className="bag-item-bottom">
                        <div className="bag-qty-stepper">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              updateQuantity(
                                item.productId || item.id,
                                item.colourName ?? item.selectedColor ?? null,
                                item.sizeLabel ?? item.selectedSize ?? null,
                                item.quantity - 1
                              )
                            }
                          >
                            <Minus size={13} strokeWidth={1.5} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() =>
                              updateQuantity(
                                item.productId || item.id,
                                item.colourName ?? item.selectedColor ?? null,
                                item.sizeLabel ?? item.selectedSize ?? null,
                                item.quantity + 1
                              )
                            }
                          >
                            <Plus size={13} strokeWidth={1.5} />
                          </button>
                        </div>

                        <button
                          type="button"
                          className="bag-remove-btn"
                          onClick={() =>
                            removeFromCart(
                              item.productId || item.id,
                              item.colourName ?? item.selectedColor ?? null,
                              item.sizeLabel ?? item.selectedSize ?? null
                            )
                          }
                        >
                          <Trash2 size={13} strokeWidth={1.5} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Right Column: Order Summary Card */}
            <aside className="bag-summary-col">
              <div className="bag-summary-card">
                <h2 className="bag-summary-title">Order Summary</h2>

                <div className="summary-lines">
                  <div className="summary-line">
                    <span>Subtotal</span>
                    <span>{formatNaira(subtotal)}</span>
                  </div>
                  <div className="summary-line summary-total">
                    <span>Total</span>
                    <span>{formatNaira(subtotal)}</span>
                  </div>
                </div>

                <p
                  style={{
                    fontSize: '12px',
                    color: 'var(--ink-charcoal)',
                    marginBottom: '20px',
                  }}
                >
                  Delivery fee &amp; estimated delivery calculated at checkout
                </p>

                {hasOutOfStock ? (
                  <button
                    type="button"
                    disabled
                    className="btn btn-primary bag-checkout-btn"
                    style={{ opacity: 0.5, cursor: 'not-allowed', width: '100%' }}
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <Link
                    to="/checkout"
                    className="btn btn-primary bag-checkout-btn"
                  >
                    Proceed to Checkout
                  </Link>
                )}

                <div className="bag-continue-wrap">
                  <Link to="/shop" className="bag-continue-link">
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default Bag;
