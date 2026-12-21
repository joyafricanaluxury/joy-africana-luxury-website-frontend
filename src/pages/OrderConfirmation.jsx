import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useStoreBootstrap } from '../context/StoreBootstrapContext';
import { apiFetch, formatNaira, resolveImageUrl } from '../services/api';
import './OrderConfirmation.css';

function OrderConfirmation() {
  const [searchParams] = useSearchParams();
  const reference = searchParams.get('reference') || searchParams.get('trxref');
  const { clearCart } = useStore();
  const { storeSettings } = useStoreBootstrap();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(Boolean(reference));
  const [verificationFailed, setVerificationFailed] = useState(false);

  useEffect(() => {
    if (!reference) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    apiFetch(`/api/checkout/verify/${encodeURIComponent(reference)}`)
      .then((res) => {
        if (cancelled) return;
        const o = res?.order || res;
        if (o && o.orderNumber) {
          const items = res?.items || o.items || [];
          setOrder({
            id: o.id,
            orderNumber: o.orderNumber,
            date: o.createdAt,
            subtotal: Number(o.subtotal ?? 0),
            deliveryFee: Number(o.deliveryFee ?? 0),
            total: Number(o.totalAmount ?? 0),
            deliveryMethod:
              o.deliveryMethod === 'pickup'
                ? 'Pick Up at the Store'
                : 'Doorstep Delivery',
            estimatedDelivery:
              o.deliveryMethod === 'pickup'
                ? 'Ready for Store Pickup'
                : 'Doorstep Delivery',
            paymentMethod: o.paymentGateway || 'Paystack',
            customer: {
              fullName: o.customerName,
              email: o.customerEmail,
              phone: o.customerPhone,
            },
            shippingAddress:
              o.deliveryMethod === 'doorstep'
                ? {
                    streetAddress: o.shippingStreetAddress || '',
                    region: o.shippingRegion || '',
                    city: o.shippingCity || '',
                    state: o.shippingState || '',
                    country: o.shippingCountry || '',
                    notes: o.deliveryNotes || '',
                  }
                : null,
            items: items.map((it) => ({
              id: it.id,
              name: it.productNameSnapshot,
              selectedColor: it.colourNameSnapshot,
              selectedSize: it.sizeLabelSnapshot,
              image: resolveImageUrl(it.imageUrlSnapshot || ''),
              price: Number(it.unitPriceSnapshot ?? 0),
              quantity: it.quantity,
            })),
          });
          clearCart();
        } else {
          setVerificationFailed(true);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setOrder(null);
          setVerificationFailed(true);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [reference, clearCart]);

  if (loading) {
    return (
      <main className="confirm-page">
        <div className="container confirm-empty">
          <div
            aria-hidden="true"
            style={{
              width: '32px',
              height: '32px',
              border: '2px solid #EDD8E4',
              borderTopColor: '#261129',
              borderRadius: '50%',
              margin: '0 auto 16px',
              animation: 'spin 0.8s linear infinite',
            }}
          />
          <h1 className="confirm-title">Verifying Your Payment…</h1>
          <p className="confirm-subcopy">
            Please wait while we confirm your transaction with Paystack.
          </p>
        </div>
      </main>
    );
  }

  if (verificationFailed) {
    return (
      <main className="confirm-page">
        <div className="container confirm-empty">
          <h1 className="confirm-title">Payment Not Completed</h1>
          <p className="confirm-subcopy">
            Your payment was not completed. Your items are still saved in your
            bag.
          </p>
          <Link to="/checkout" className="btn btn-primary">
            Return to Checkout
          </Link>
        </div>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="confirm-page">
        <div className="container confirm-empty">
          <h1 className="confirm-title">No Recent Order Found</h1>
          <p className="confirm-subcopy">
            Explore our latest collections to place a new order.
          </p>
          <Link to="/shop" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  const pickupAddress =
    storeSettings?.pickupAddress ||
    'Mercigold Plaza, opposite Jedo Housing Estate, Lugbe, Airport Road, Abuja, Nigeria';

  return (
    <main className="confirm-page">
      <div className="container confirm-container">
        {/* Confirmation Header Card */}
        <section className="confirm-hero-card">
          <div className="confirm-check-badge" aria-hidden="true">
            <Check size={24} strokeWidth={1.6} />
          </div>
          <span className="confirm-order-badge">
            Order #{order.orderNumber}
          </span>
          <h1 className="confirm-title">Thank You for Your Order</h1>
          <p className="confirm-subcopy">
            A confirmation has been sent to{' '}
            <strong>{order.customer.email}</strong>.
          </p>
        </section>

        {/* Itemized Receipt & Delivery Summary */}
        <section className="confirm-receipt">
          <div className="confirm-meta-grid">
            <div className="confirm-meta-box">
              <h3>Customer</h3>
              <p>{order.customer.fullName}</p>
              <p>{order.customer.email}</p>
              <p>{order.customer.phone}</p>
            </div>
            <div className="confirm-meta-box">
              <h3>{order.deliveryMethod}</h3>
              {order.deliveryMethod === 'Pick Up at the Store' ||
              !order.shippingAddress ? (
                <>
                  <p>Collect directly from our store</p>
                  <p>{pickupAddress}</p>
                </>
              ) : (
                <>
                  <p>{order.shippingAddress.streetAddress}</p>
                  <p>
                    {[
                      order.shippingAddress.region,
                      order.shippingAddress.city,
                      order.shippingAddress.state,
                    ]
                      .filter(Boolean)
                      .join(', ')}
                  </p>
                  <p>{order.shippingAddress.country}</p>
                  {order.shippingAddress.notes && (
                    <p className="confirm-note">
                      Note: {order.shippingAddress.notes}
                    </p>
                  )}
                </>
              )}
            </div>
            <div className="confirm-meta-box">
              <h3>Payment</h3>
              <p>Paid via Paystack</p>
            </div>
          </div>

          <div className="confirm-items">
            <h2 className="confirm-items-heading">Items Ordered</h2>
            {order.items.map((item, idx) => (
              <div key={item.id || idx} className="confirm-item-row">
                <div className="confirm-item-thumb">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="confirm-item-info">
                  <p className="confirm-item-name">{item.name}</p>
                  <p className="confirm-item-meta">
                    Qty: {item.quantity}
                    {item.selectedColor ? ` · ${item.selectedColor}` : ''}
                    {item.selectedSize ? ` · ${item.selectedSize}` : ''}
                  </p>
                </div>
                <span className="confirm-item-price">
                  {formatNaira(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="confirm-totals">
            <div className="summary-line">
              <span>Subtotal</span>
              <span>{formatNaira(order.subtotal)}</span>
            </div>
            <div className="summary-line">
              <span>Delivery Fee</span>
              <span>
                {order.deliveryFee === 0
                  ? 'Free'
                  : formatNaira(order.deliveryFee)}
              </span>
            </div>
            <div className="summary-line summary-total">
              <span>Total</span>
              <span>{formatNaira(order.total)}</span>
            </div>
          </div>

          <div className="confirm-actions">
            <Link to="/shop" className="btn btn-primary">
              Continue Shopping
            </Link>
            <Link to="/orders" className="btn btn-outline">
              View My Orders
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default OrderConfirmation;
