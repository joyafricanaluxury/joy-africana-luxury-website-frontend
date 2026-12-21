import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  apiFetch,
  formatNaira,
  getCustomerToken,
  resolveImageUrl,
} from '../services/api';
import './Orders.css';

function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!getCustomerToken()) {
      navigate('/login', { replace: true });
      return;
    }

    let cancelled = false;
    apiFetch('/api/account/orders')
      .then((res) => {
        if (cancelled) return;
        const list = Array.isArray(res) ? res : res?.items || [];
        setOrders(
          list.map((o) => ({
            ...o,
            date: o.createdAt,
            total: Number(o.totalAmount ?? 0),
            items: (o.items || []).map((it) => ({
              ...it,
              name: it.productNameSnapshot,
              image: resolveImageUrl(it.imageUrlSnapshot || ''),
            })),
          }))
        );
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  return (
    <main className="orders-page">
      <header className="orders-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Orders</span>
          </nav>
          <h1 className="orders-title">Order History</h1>
        </div>
      </header>

      <div className="container orders-body">
        {loading ? (
          <p style={{ textAlign: 'center', color: '#634D66', padding: '48px 16px' }}>
            Loading your orders…
          </p>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 16px' }}>
            <p style={{ color: '#634D66', marginBottom: '20px', fontSize: '14px' }}>
              You haven&apos;t placed any orders yet.
            </p>
            <Link to="/shop" className="btn btn-primary">
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => {
              const totalItems = order.items.reduce(
                (sum, item) => sum + (item.quantity || 1),
                0
              );
              const formattedDate = new Date(order.date).toLocaleDateString(
                'en-NG',
                {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                }
              );

              return (
                <article key={order.id} className="order-card">
                  <div className="order-card-top">
                    <div>
                      <span className="order-card-number">
                        #{order.orderNumber}
                      </span>
                      <span className="order-card-date">{formattedDate}</span>
                    </div>
                  </div>

                  <div className="order-card-middle">
                    <div className="order-thumbs-row">
                      {order.items.slice(0, 4).map((item, idx) => (
                        <div key={item.id || idx} className="order-mini-thumb">
                          <img
                            src={item.image}
                            alt={item.name || 'Item'}
                            loading="lazy"
                          />
                        </div>
                      ))}
                    </div>
                    <p className="order-items-summary">
                      {totalItems} {totalItems === 1 ? 'piece' : 'pieces'}{' '}
                      &middot;{' '}
                      {order.deliveryMethod === 'pickup'
                        ? 'Pick Up at the Store'
                        : `Doorstep Delivery${
                            order.shippingRegion
                              ? ` · ${order.shippingRegion}`
                              : ''
                          }`}
                    </p>
                  </div>

                  <div className="order-card-bottom">
                    <p className="order-card-total">
                      Total: <strong>{formatNaira(order.total)}</strong>
                    </p>
                    <Link
                      to={`/orders/${order.orderNumber}`}
                      className="btn btn-outline order-details-btn"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

export default Orders;
