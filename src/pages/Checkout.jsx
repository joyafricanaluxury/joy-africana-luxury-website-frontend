import { useState, useEffect, useRef, useMemo } from 'react';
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

  const [country, setCountry] = useState('');
  const [stateName, setStateName] = useState('');
  const [city, setCity] = useState('');
  const [selectedZoneId, setSelectedZoneId] = useState(
    () => user?.savedDeliveryZoneId || user?.savedDeliveryZone?.id || ''
  );
  const [streetAddress, setStreetAddress] = useState(
    () => user?.savedStreetAddress || user?.address?.streetAddress || ''
  );
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Prefill contact and saved address when user hydrates
  useEffect(() => {
    if (!user) return;
    setFullName((prev) => prev || user.name || '');
    setEmail((prev) => prev || user.email || '');
    setPhone((prev) => prev || user.phone || '');
    setStreetAddress(
      (prev) => prev || user.savedStreetAddress || user.address?.streetAddress || ''
    );
    if (user.savedDeliveryZoneId && !selectedZoneId) {
      setSelectedZoneId(user.savedDeliveryZoneId);
    }
  }, [user]);

  // Initialize cascading location dropdowns from live deliveryZones
  const countries = useMemo(
    () => Array.from(new Set(deliveryZones.map((z) => z.country))),
    [deliveryZones]
  );

  useEffect(() => {
    if (deliveryZones.length === 0) return;
    if (selectedZoneId) {
      const saved = deliveryZones.find((z) => z.id === selectedZoneId);
      if (saved) {
        setCountry(saved.country);
        setStateName(saved.state);
        setCity(saved.city);
        return;
      }
    }
    if (!country && countries.length > 0) {
      const defCountry = countries.includes('Nigeria') ? 'Nigeria' : countries[0];
      setCountry(defCountry);
    }
  }, [deliveryZones, selectedZoneId, country, countries]);

  const states = useMemo(
    () =>
      Array.from(
        new Set(
          deliveryZones
            .filter((z) => z.country === country)
            .map((z) => z.state)
        )
      ),
    [deliveryZones, country]
  );

  useEffect(() => {
    if (states.length > 0 && !states.includes(stateName)) {
      setStateName(states[0]);
    }
  }, [states, stateName]);

  const cities = useMemo(
    () =>
      Array.from(
        new Set(
          deliveryZones
            .filter((z) => z.country === country && z.state === stateName)
            .map((z) => z.city)
        )
      ),
    [deliveryZones, country, stateName]
  );

  useEffect(() => {
    if (cities.length > 0 && !cities.includes(city)) {
      setCity(cities[0]);
    }
  }, [cities, city]);

  const regions = useMemo(
    () =>
      deliveryZones.filter(
        (z) =>
          z.country === country && z.state === stateName && z.city === city
      ),
    [deliveryZones, country, stateName, city]
  );

  const selectedZone = useMemo(
    () => deliveryZones.find((z) => z.id === selectedZoneId) || null,
    [deliveryZones, selectedZoneId]
  );

  useEffect(() => {
    if (cart.length === 0 && !justSubmitted.current) {
      navigate('/bag', { replace: true });
    }
  }, [cart.length, navigate]);

  useEffect(() => {
    if (storeSettings?.pickupEnabled === false && deliveryMethod === 'pickup') {
      setDeliveryMethod('doorstep');
    }
  }, [storeSettings?.pickupEnabled, deliveryMethod]);

  const deliveryFee =
    deliveryMethod === 'pickup'
      ? Number(storeSettings?.pickupFee ?? 0)
      : selectedZone
      ? Number(selectedZone.fee)
      : null;

  const finalTotal = subtotal + (deliveryFee || 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg(
        'Please fill in your full name, email address, and phone number.'
      );
      return;
    }
    if (deliveryMethod === 'doorstep') {
      if (!selectedZone) {
        setErrorMsg(
          'Please select your Region / Area to calculate delivery fee.'
        );
        return;
      }
      if (!streetAddress.trim()) {
        setErrorMsg('Please enter your street address.');
        return;
      }
    }
    setErrorMsg('');
    setSubmitting(true);

    try {
      const res = await apiFetch('/api/checkout/initialize', {
        method: 'POST',
        body: JSON.stringify({
          customerName: fullName.trim(),
          customerEmail: email.trim(),
          customerPhone: phone.trim(),
          deliveryMethod: deliveryMethod === 'pickup' ? 'pickup' : 'doorstep',
          deliveryZoneId:
            deliveryMethod === 'doorstep' ? selectedZone.id : null,
          shippingStreetAddress:
            deliveryMethod === 'doorstep' ? streetAddress.trim() : null,
          deliveryNotes: notes.trim() || null,
          callbackUrl: `${window.location.origin}/order-confirmation`,
          items: cart.map((item) => ({
            productId: item.productId || item.id,
            colourId: item.colourId ?? null,
            sizeId: item.sizeId ?? null,
            quantity: item.quantity,
          })),
        }),
      });

      if (res?.authorizationUrl) {
        justSubmitted.current = true;
        window.location.href = res.authorizationUrl;
      } else {
        setErrorMsg('Unable to initialize payment. Please try again.');
        setSubmitting(false);
      }
    } catch (err) {
      if (err.status === 409 && err.code === 'ITEMS_UNAVAILABLE') {
        markUnavailableItems(err.data?.unavailableItems || []);
        setBagBannerAlert(
          'Some items in your bag are out of stock and cannot be purchased.'
        );
        navigate('/bag');
        return;
      }
      setErrorMsg(err.message || 'Checkout failed. Please try again.');
      setSubmitting(false);
    }
  };

  if (cart.length === 0) return null;

  const pickupEnabled = storeSettings?.pickupEnabled !== false;
  const pickupAddress =
    storeSettings?.pickupAddress ||
    'Mercigold Plaza, opposite Jedo Housing Estate, Lugbe, Airport Road, Abuja, Nigeria';
  const pickupFee = Number(storeSettings?.pickupFee ?? 0);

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
                {!user && (
                  <Link to="/login" className="checkout-login-link">
                    Returning client? Sign in
                  </Link>
                )}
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
                  <span className="delivery-option-title">
                    Doorstep Delivery
                  </span>
                  <span className="delivery-option-fee">
                    {selectedZone?.estimatedTimeframe
                      ? `Estimated: ${selectedZone.estimatedTimeframe}`
                      : 'Delivered to your doorstep'}
                  </span>
                </button>
                {pickupEnabled && (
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
                      Collect directly from our store (
                      {pickupFee === 0 ? 'Free' : formatNaira(pickupFee)})
                    </span>
                  </button>
                )}
              </div>

              {deliveryMethod === 'pickup' && pickupEnabled ? (
                <div className="pickup-info-box">
                  <strong>Store Pickup Selected</strong> &mdash; Collect your
                  order at <strong>{pickupAddress}</strong>.
                  {storeSettings?.pickupInstructions
                    ? ` ${storeSettings.pickupInstructions}`
                    : ' Readiness updates will be sent once your order is confirmed.'}
                </div>
              ) : (
                <div className="checkout-fields" style={{ marginTop: '20px' }}>
                  {deliveryZones.length === 0 ? (
                    <p style={{ fontSize: '13px', color: '#634D66' }}>
                      No active doorstep delivery zones are configured yet.
                      {pickupEnabled
                        ? ' Please select Pick Up at the Store or contact us.'
                        : ' Please contact us for delivery assistance.'}
                    </p>
                  ) : (
                    <>
                      <div className="field-row-2">
                        <div className="field-group">
                          <label htmlFor="chk-country">Country *</label>
                          <select
                            id="chk-country"
                            value={country}
                            onChange={(e) => {
                              setCountry(e.target.value);
                              setSelectedZoneId('');
                            }}
                          >
                            {countries.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="field-group">
                          <label htmlFor="chk-state">State *</label>
                          <select
                            id="chk-state"
                            value={stateName}
                            onChange={(e) => {
                              setStateName(e.target.value);
                              setSelectedZoneId('');
                            }}
                          >
                            {states.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="field-row-2">
                        <div className="field-group">
                          <label htmlFor="chk-city">City *</label>
                          <select
                            id="chk-city"
                            value={city}
                            onChange={(e) => {
                              setCity(e.target.value);
                              setSelectedZoneId('');
                            }}
                          >
                            {cities.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="field-group">
                          <label htmlFor="chk-region">
                            Region / LGA / Area *
                          </label>
                          <select
                            id="chk-region"
                            required
                            value={selectedZoneId}
                            onChange={(e) => setSelectedZoneId(e.target.value)}
                          >
                            <option value="">Select Region / Area</option>
                            {regions.map((z) => (
                              <option key={z.id} value={z.id}>
                                {z.region} ({formatNaira(z.fee)})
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
                        <label htmlFor="chk-notes">
                          Delivery Notes (Optional)
                        </label>
                        <input
                          id="chk-notes"
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Gate code or drop-off instructions"
                        />
                      </div>
                    </>
                  )}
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
                    key={`${item.productId || item.id}-${
                      item.selectedColor || ''
                    }-${item.selectedSize || ''}`}
                    className="checkout-item-row"
                  >
                    <div className="checkout-item-thumb">
                      <img src={item.imageUrl || item.image} alt={item.name} />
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
                      {formatNaira(
                        (item.unitPrice ?? item.price) * item.quantity
                      )}
                    </span>
                  </div>
                ))}
              </div>

              <div className="checkout-est-delivery">
                <span>Estimated Delivery:</span>{' '}
                <strong>
                  {deliveryMethod === 'pickup'
                    ? `Pick Up at the Store (${
                        pickupFee === 0 ? 'Free' : formatNaira(pickupFee)
                      })`
                    : selectedZone?.estimatedTimeframe
                    ? `${selectedZone.estimatedTimeframe} (Doorstep Delivery)`
                    : 'Select Region / Area'}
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
                disabled={
                  submitting ||
                  (deliveryMethod === 'doorstep' && deliveryZones.length === 0)
                }
              >
                {submitting
                  ? 'Redirecting to Paystack...'
                  : 'Proceed to Payment'}
              </button>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
}

export default Checkout;
