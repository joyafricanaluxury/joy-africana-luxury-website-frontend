import { Link, useLocation } from 'react-router-dom';
import './PolicyLayout.css';

const POLICY_TABS = [
  { to: '/shipping-policy', label: 'Shipping & Delivery' },
  { to: '/returns-policy', label: 'Returns & Exchanges' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms-conditions', label: 'Terms & Conditions' },
];

function PolicyLayout({ title, children }) {
  const { pathname } = useLocation();

  return (
    <main className="policy-page">
      <header className="policy-header">
        <div className="container policy-container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>{title}</span>
          </nav>

          <span className="policy-eyebrow">Legal &amp; Client Care</span>
          <h1 className="policy-title">{title}</h1>
          <p className="policy-updated">Last Updated: December 2026</p>
        </div>
      </header>

      {/* Quick Policy Switcher Bar */}
      <div className="policy-tabs-bar">
        <div className="container policy-tabs-scroll">
          {POLICY_TABS.map((tab) => {
            const isActive =
              pathname === tab.to ||
              (pathname === '/terms' && tab.to === '/terms-conditions');
            return (
              <Link
                key={tab.to}
                to={tab.to}
                className={`policy-tab ${isActive ? 'is-active' : ''}`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Structured Sections */}
      <div className="container policy-container policy-body">
        <div className="policy-content">{children}</div>

        {/* Bottom Contact Card */}
        <aside className="policy-contact-card">
          <h2>Questions About This Policy?</h2>
          <p>
            Our client concierge is available to assist you with any questions
            regarding your orders, delivery, or legal rights.
          </p>
          <div className="policy-contact-actions">
            <a
              href="https://wa.me/2348119038735"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              WhatsApp: +234 811 903 8735
            </a>
            <a
              href="https://tiktok.com/@joyafricanaluxury"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              @joyafricanaluxury
            </a>
            <Link to="/contact" className="btn btn-outline">
              Contact Us
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default PolicyLayout;
