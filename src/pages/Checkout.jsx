import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { useStoreBootstrap } from '../context/StoreBootstrapContext';
import { apiFetch, formatNaira } from '../services/api';
import './Checkout.css';

function Checkout() {
  const {
    cart,
    subtotal,
    user,
    markUnavailableItems,
    setBagBannerAlert,
  } = useStore();
  const { deliveryZones, storeSettings } = useStoreBootstrap();
  const navigate = useNavigate();
  const justSubmitted = useRef(false);
  const [submitting, setSubmitting] = useState(false);

  const [fullName, setFullName] = useState(() => user?.name || '');
  const [email, setEmail] = useState(() => user?.email || '');
  const [phone, setPhone] = useState(() => user?.phone || '');
  const [deliveryMethod, setDeliveryMethod] = useState('doorstep');
  const [country] = useState('Nigeria');
  const [stateName] = useState('FCT (Abuja)');
  const [city] = useState('Abuja');
  const [region, setRegion] = useState(() => user?.address?.region || '');
  const [streetAddress, setStreetAddress] = useState(
    () => user?.address?.streetAddress || ''
  );
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (cart.length === 0 && !justSubmitted.current) {
      navigate('/bag', { replace: true });
    }
  }, [cart.length, navigate]);

  const deliveryFee =
    deliveryMethod === 'pickup'
      ? 0
      : region
      ? region === 'Lugbe'
        ? 2500
        : 4000
      : null;

  const finalTotal = subtotal + (deliveryFee || 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg('Please fill in your full name, email address, and phone number.');
      return;
    }
    if (deliveryMethod === 'doorstep') {
      if (!region) {
        setErrorMsg('Please select your Region / Area to calculate delivery fee.');
        return;
      }
      if (!streetAddress.trim()) {
        setErrorMsg('Please enter your street address.');
        return;
      }
    }
    setErrorMsg('');

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `JAL-2026-${randomDigits}`;
    const newOrder = {
      id: `${Date.now()}`,
      orderNumber,
      date: new Date().toISOString(),
      status: 'Processing',
      customer: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
      },
      deliveryMethod:
        deliveryMethod === 'pickup'
          ? 'Pick Up at the Store'
          : 'Doorstep Delivery',
      shippingAddress:
        deliveryMethod === 'pickup'
          ? null
          : {
              country,
              state: stateName,
              city,
              region,
              streetAddress: streetAddress.trim(),
              notes: notes.trim(),
            },
      estimatedDelivery:
        deliveryMethod === 'pickup'
          ? 'Ready for Store Pickup'
          : '1–2 Business Days',
      paymentMethod: 'Payment Gateway',
      items: cart,
      subtotal,
      deliveryFee,
      total: finalTotal,
    };

    try {
      const existing = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
      localStorage.setItem(ORDERS_KEY, JSON.stringify([newOrder, ...existing]));
    } catch {
      // ignore storage errors
    }

    justSubmitted.current = true;
    clearCart();
    navigate(`/order-confirmation?order=${encodeURIComponent(orderNumber)}`);
  };

  if (cart.length === 0) return null;

  return (
    <main className="checkout-page">
      <header className="checkout-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/bag">Shopping Bag</Link>
            <span aria-hidden="true">/</span>
            <span>Checkout</span>
          </nav>
          <h1 className="checkout-title">Checkout</h1>
        </div>
      </header>

      <div className="container checkout-body">
        <form className="checkout-layout" onSubmit={handleSubmit}>
          {/* Left Column */}
          <div className="checkout-form-col">
            {errorMsg && (
              <p className="checkout-error" role="alert">
                {errorMsg}
              </p>
            )}

            {/* Section 1: Contact Information */}
            <section className="checkout-section">
              <div className="checkout-section-head">
                <h2>1. Contact Information</h2>
                <Link to="/login" className="checkout-login-link">
                  Returning client? Sign in
                </Link>
              </div>
              <div className="checkout-fields">
                <div className="field-group">
                  <label htmlFor="chk-name">Full Name *</label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Adaora Okafor"
                  />
                </div>
                <div className="field-row-2">
                  <div className="field-group">
                    <label htmlFor="chk-email">Email Address *</label>
                    <input
                      id="chk-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="adaora@example.com"
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="chk-phone">Phone Number *</label>
                    <input
                      id="chk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 800 000 0000"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Delivery Method */}
            <section className="checkout-section">
              <div className="checkout-section-head">
                <h2>2. Delivery Method</h2>
              </div>

              <div className="delivery-toggle-grid">
                <button
                  type="button"
                  className={`delivery-option-card ${
                    deliveryMethod === 'doorstep' ? 'is-selected' : ''
                  }`}
                  onClick={() => setDeliveryMethod('doorstep')}
                >
                  <span className="delivery-option-title">Doorstep Delivery</span>
                  <span className="delivery-option-fee">
                    Delivered to your doorstep (1–2 Business Days)
                  </span>
                </button>
                <button
                  type="button"
                  className={`delivery-option-card ${
                    deliveryMethod === 'pickup' ? 'is-selected' : ''
                  }`}
                  onClick={() => setDeliveryMethod('pickup')}
                >
                  <span className="delivery-option-title">
                    Pick Up at the Store
                  </span>
                  <span className="delivery-option-fee">
                    Collect directly from our store (Free)
                  </span>
                </button>
              </div>

              {deliveryMethod === 'pickup' ? (
                <div className="pickup-info-box">
                  <strong>Store Pickup Selected</strong> &mdash; Collect your
                  order at{' '}
                  <strong>
                    Mercigold Plaza, opposite Jedo Housing Estate, Lugbe, Airport
                    Road, Abuja, Nigeria
                  </strong>
                  . Readiness updates will be sent once your order is confirmed.
                </div>
              ) : (
                <div className="checkout-fields" style={{ marginTop: '20px' }}>
                <div className="field-row-2">
                  <div className="field-group">
                    <label htmlFor="chk-country">Country</label>
                    <select id="chk-country" value={country} disabled>
                      <option value="Nigeria">Nigeria</option>
                    </select>
                  </div>
                  <div className="field-group">
                    <label htmlFor="chk-state">State</label>
                    <select id="chk-state" value={stateName} disabled>
                      <option value="FCT (Abuja)">FCT (Abuja)</option>
                    </select>
                  </div>
                </div>

                <div className="field-row-2">
                  <div className="field-group">
                    <label htmlFor="chk-city">City</label>
                    <select id="chk-city" value={city} disabled>
                      <option value="Abuja">Abuja</option>
                    </select>
                  </div>
                  <div className="field-group">
                    <label htmlFor="chk-region">Region / LGA / Area *</label>
                    <select
                      id="chk-region"
                      required
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                    >
                      <option value="">Select Region / Area</option>
                      {ABUJA_REGIONS.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="chk-street">Street Address *</label>
                  <input
                    id="chk-street"
                    type="text"
                    required
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="Street name, house/apartment number, estate/landmark"
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="chk-notes">Delivery Notes (Optional)</label>
                  <input
                    id="chk-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Gate code or drop-off instructions"
                  />
                </div>
              </div>
              )}
            </section>
          </div>

          {/* Right Column: Sticky Order Summary */}
          <aside className="checkout-summary-col">
            <div className="checkout-summary-card">
              <h2 className="checkout-summary-title">Order Summary</h2>

              <div className="checkout-items-scroll">
                {cart.map((item) => (
                  <div
                    key={`${item.id}-${item.selectedColor || ''}-${
                      item.selectedSize || ''
                    }`}
                    className="checkout-item-row"
                  >
                    <div className="checkout-item-thumb">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="checkout-item-info">
                      <p className="checkout-item-name">{item.name}</p>
                      <p className="checkout-item-meta">
                        Qty: {item.quantity}
                        {item.selectedColor ? ` · ${item.selectedColor}` : ''}
                        {item.selectedSize ? ` · ${item.selectedSize}` : ''}
                      </p>
                    </div>
                    <span className="checkout-item-price">
                      {formatNaira(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="checkout-est-delivery">
                <span>Estimated Delivery:</span>{' '}
                <strong>
                  {deliveryMethod === 'pickup'
                    ? 'Pick Up at the Store (Free)'
                    : '1–2 Business Days (Doorstep Delivery)'}
                </strong>
              </div>

              <div className="summary-lines">
                <div className="summary-line">
                  <span>Subtotal</span>
                  <span>{formatNaira(subtotal)}</span>
                </div>
                <div className="summary-line">
                  <span>Delivery Fee</span>
                  <span>
                    {deliveryFee === null
                      ? 'Select region to calculate'
                      : deliveryFee === 0
                      ? 'Free'
                      : formatNaira(deliveryFee)}
                  </span>
                </div>
                <div className="summary-line summary-total">
                  <span>Total</span>
                  <span>{formatNaira(finalTotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary checkout-place-btn"
                disabled={submitting}
              >
                {submitting ? 'Redirecting to Paystack...' : 'Proceed to Payment'}
              </button>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
}

export default Checkout;
