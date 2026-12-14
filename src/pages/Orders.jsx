import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch, formatNaira } from '../services/api';
import './Orders.css';

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    let cancelled = false;
    apiFetch('/api/account/orders')
      .then((res) => {
        if (!cancelled) {
          setOrders(
            (res?.items || []).map((o) => ({
              ...o,
              date: o.createdAt,
              total: o.totalAmount,
              items: Array.from({ length: o.itemCount || 1 }, () => ({ quantity: 1 })),
            }))
          );
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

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
        <div className="orders-list">
          {orders.map((order) => {
            const totalItems = order.items.reduce(
              (sum, item) => sum + item.quantity,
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
                      <div key={idx} className="order-mini-thumb">
                        <img src={item.image} alt={item.name} loading="lazy" />
                      </div>
                    ))}
                  </div>
                  <p className="order-items-summary">
                    {totalItems} {totalItems === 1 ? 'piece' : 'pieces'} &middot;{' '}
                    {order.deliveryMethod === 'Pick Up at the Store' ||
                    !order.shippingAddress
                      ? 'Pick Up at the Store'
                      : `${order.shippingAddress.region}, ${order.shippingAddress.city}`}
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
      </div>
    </main>
  );
}

export default Orders;
