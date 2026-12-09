import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Categories from './pages/Categories';
import Shop from './pages/Shop';

const ROUTE_PLACEHOLDERS = [
  '/product/:id',
  '/search',
  '/bag',
  '/checkout',
  '/login',
  '/register',
  '/wishlist',
  '/orders',
  '/about',
  '/contact',
  '/faqs',
  '/shipping-policy',
  '/returns-policy',
  '/privacy-policy',
  '/terms',
];

function PlaceholderPage({ title }) {
  return (
    <main className="container" style={{ padding: '96px 32px', textAlign: 'center' }}>
      <span className="label-uppercase" style={{ color: 'var(--ink-gray)' }}>
        Joy Africana Luxury
      </span>
      <h1
        className="font-serif"
        style={{ fontSize: '40px', fontWeight: 400, marginTop: '10px' }}
      >
        {title}
      </h1>
    </main>
  );
}

function App() {
  const [bagCount, setBagCount] = useState(0);

  const handleQuickAdd = () => {
    setBagCount((prev) => prev + 1);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar bagCount={bagCount} />
      <Routes>
        <Route path="/" element={<Home onQuickAdd={handleQuickAdd} />} />
        <Route path="/categories" element={<Categories />} />
        <Route
          path="/categories/:slug"
          element={<Shop onQuickAdd={handleQuickAdd} />}
        />
        <Route path="/shop" element={<Shop onQuickAdd={handleQuickAdd} />} />
        {ROUTE_PLACEHOLDERS.map((path) => (
          <Route
            key={path}
            path={path}
            element={<PlaceholderPage title={path.replace('/', '').replace('-', ' ')} />}
          />
        ))}
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
