import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Categories from './pages/Categories';
import CategoryDetail from './pages/CategoryDetail';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Search from './pages/Search';
import Bag from './pages/Bag';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import Login from './pages/Login';
import Register from './pages/Register';
import Wishlist from './pages/Wishlist';
import Orders from './pages/Orders';
import OrderDetail from './pages/OrderDetail';
import Contact from './pages/Contact';
import Faqs from './pages/Faqs';
import Account from './pages/Account';
import ShippingPolicy from './pages/ShippingPolicy';
import ReturnsPolicy from './pages/ReturnsPolicy';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';

const ROUTE_PLACEHOLDERS = [
  '/about',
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

function AppShell() {
  const { cartCount } = useStore();

  return (
    <>
      <ScrollToTop />
      <Navbar bagCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/:slug" element={<CategoryDetail />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:slug" element={<ProductDetail />} />
        <Route path="/search" element={<Search />} />
        <Route path="/bag" element={<Bag />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/orders/:orderNumber" element={<OrderDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/account" element={<Account />} />
        <Route path="/shipping-policy" element={<ShippingPolicy />} />
        <Route path="/returns-policy" element={<ReturnsPolicy />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/terms" element={<TermsConditions />} />
        {ROUTE_PLACEHOLDERS.map((path) => (
          <Route
            key={path}
            path={path}
            element={
              <PlaceholderPage title={path.replace('/', '').replace('-', ' ')} />
            }
          />
        ))}
      </Routes>
      <Footer />
    </>
  );
}

function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
