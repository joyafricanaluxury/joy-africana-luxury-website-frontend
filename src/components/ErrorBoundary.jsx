import { Component } from 'react';
import { Link } from 'react-router-dom';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Storefront render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main style={{ padding: '96px 20px', textAlign: 'center', backgroundColor: '#FFFBFD' }}>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '34px',
              fontWeight: 400,
              color: '#261129',
              marginBottom: '12px',
            }}
          >
            Something went wrong
          </h1>
          <p style={{ fontSize: '14px', color: '#634D66', marginBottom: '24px' }}>
            We couldn&apos;t load this page properly. Please refresh or return to the homepage.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => window.location.reload()}
            >
              Reload Page
            </button>
            <Link
              to="/"
              className="btn btn-outline"
              onClick={() => this.setState({ hasError: false })}
            >
              Return Home
            </Link>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
