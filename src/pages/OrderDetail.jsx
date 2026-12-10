import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getOrderByNumber } from '../data/orders';
import { formatNaira } from '../data/products';
import { useStore } from '../context/StoreContext';
import './OrderDetail.css';

function OrderDetail() {
  const { orderNumber } = useParams();
  const navigate = useNavigate();
  const { addToCart, showToast } = useStore();
  const order = getOrderByNumber(orderNumber);

  if (!order) {
    return (
      <main className="od-page">
        <div className="container od-not-found">
          <h1 className="od-title">Order Not Found</h1>
          <p className="od-subcopy">
            We couldn&apos;t locate order #{orderNumber}.
          </p>
          <Link to="/orders" className="btn btn-primary">
            Back to Orders
          </Link>
        </div>
      </main>
    );
  }

  const handleReorder = () => {
    order.items.forEach((item) => {
      addToCart(item, {
        quantity: item.quantity,
        selectedColor: item.selectedColor || null,
        selectedSize: item.selectedSize || null,
      });
    });
    showToast('Items added to your bag');
    navigate('/bag');
  };

  return (
    <main className="od-page">
      <div className="container">
        <div className="od-topbar">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/orders">Orders</Link>
            <span aria-hidden="true">/</span>
            <span>#{order.orderNumber}</span>
          </nav>

          <Link to="/orders" className="od-back-link">
            <ArrowLeft size={14} strokeWidth={1.5} />
            <span>Back to Orders</span>
          </Link>
        </div>

        <header className="od-header">
          <h1 className="od-title">Order #{order.orderNumber}</h1>
          <p className="od-date">
            Placed on{' '}
            {new Date(order.date).toLocaleDateString('en-NG', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </header>

        {/* Two-Column Detail Layout */}
        <div className="od-layout">
          {/* Left Column: Ordered Items */}
          <div className="od-items-col">
            <h2 className="od-section-heading">Ordered Pieces</h2>
            <div className="od-items-list">
              {order.items.map((item, idx) => (
                <article key={idx} className="od-item-row">
                  <Link
                    to={`/product/${item.slug || item.id}`}
                    className="od-item-thumb"
                  >
                    <img src={item.image} alt={item.name} />
                  </Link>
                  <div className="od-item-info">
                    <Link
                      to={`/product/${item.slug || item.id}`}
                      className="od-item-name"
                    >
                      {item.name}
                    </Link>
                    <p className="od-item-meta">
                      Qty: {item.quantity}
                      {item.selectedColor ? ` · ${item.selectedColor}` : ''}
                      {item.selectedSize ? ` · ${item.selectedSize}` : ''}
                    </p>
                  </div>
                  <p className="od-item-subtotal">
                    {formatNaira(item.price * item.quantity)}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column: Abuja Delivery & Payment Summary */}
          <aside className="od-summary-col">
            <div className="od-summary-card">
              <div className="od-summary-block">
                <h3>{order.deliveryMethod || 'Doorstep Delivery'}</h3>
                <p>{order.customer.fullName}</p>
                <p>{order.customer.phone}</p>
                {order.deliveryMethod === 'Pick Up at the Store' ||
                !order.shippingAddress ? (
                  <>
                    <p>Collect directly from our store (Free)</p>
                    <p>
                      Mercigold Plaza, opposite Jedo Housing Estate, Lugbe,
                      Airport Road, Abuja, Nigeria
                    </p>
                  </>
                ) : (
                  <>
                    <p>{order.shippingAddress.streetAddress}</p>
                    <p>
                      {order.shippingAddress.region},{' '}
                      {order.shippingAddress.city},{' '}
                      {order.shippingAddress.state},{' '}
                      {order.shippingAddress.country}
                    </p>
                  </>
                )}
                <p className="od-est-note">
                  Estimated Delivery: {order.estimatedDelivery || '1–2 Business Days'}
                </p>
              </div>

              <div className="od-summary-block">
                <h3>Payment Summary</h3>
                <p className="od-paid-note">
                  Paid via {order.paymentMethod || 'Payment Gateway'}
                </p>
                <div className="summary-lines">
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
              </div>

              <button
                type="button"
                className="btn btn-primary od-reorder-btn"
                onClick={handleReorder}
              >
                Reorder Items
              </button>

              <div className="od-help-wrap">
                <Link to="/contact" className="od-help-link">
                  Need Help? Contact Us
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default OrderDetail;
