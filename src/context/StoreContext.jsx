import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const StoreContext = createContext(null);

const CART_KEY = 'jal_cart';
const WISHLIST_KEY = 'jal_wishlist';
const PROMO_KEY = 'jal_promo';
const USER_KEY = 'joy_africana_user';

export const FREE_SHIPPING_THRESHOLD = 250000;
export const STANDARD_SHIPPING_FEE = 5000;

const PROMO_CODES = {
  JOY10: 0.1,
  WELCOME15: 0.15,
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(CART_KEY, []));
  const [wishlist, setWishlist] = useState(() => readStorage(WISHLIST_KEY, []));
  const [promoCode, setPromoCode] = useState(() => readStorage(PROMO_KEY, null));
  const [user, setUser] = useState(() => readStorage(USER_KEY, null));
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(PROMO_KEY, JSON.stringify(promoCode));
    } catch {
      // ignore storage quota errors
    }
  }, [promoCode]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_KEY);
      }
    } catch {
      // ignore storage quota errors
    }
  }, [user]);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = useCallback(
    (product, { quantity = 1, selectedColor = null, selectedSize = null } = {}) => {
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) =>
            item.id === product.id &&
            item.selectedColor === selectedColor &&
            item.selectedSize === selectedSize
        );
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: updated[idx].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            id: product.id,
            slug: product.slug || product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category,
            selectedColor,
            selectedSize,
            quantity,
          },
        ];
      });
      showToast('Added to your bag');
    },
    [showToast]
  );

  const updateQuantity = useCallback((index, delta) => {
    setCart((prev) => {
      const updated = [...prev];
      if (!updated[index]) return prev;
      const nextQty = updated[index].quantity + delta;
      if (nextQty <= 0) {
        return updated.filter((_, i) => i !== index);
      }
      updated[index] = { ...updated[index], quantity: nextQty };
      return updated;
    });
  }, []);

  const removeFromCart = useCallback((index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const applyPromo = useCallback((rawCode) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) return { ok: false, message: 'Please enter a promo code.' };
    if (!PROMO_CODES[code]) {
      return { ok: false, message: 'Invalid promo code. Try JOY10 or WELCOME15.' };
    }
    setPromoCode(code);
    return { ok: true, message: `${code} applied` };
  }, []);

  const removePromo = useCallback(() => {
    setPromoCode(null);
  }, []);

  const toggleWishlist = useCallback((productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId) => wishlist.includes(productId),
    [wishlist]
  );

  const clearWishlist = useCallback(() => {
    setWishlist([]);
  }, []);

  const loginWithEmail = useCallback(
    ({ name, email }) => {
      const displayName =
        name?.trim() || email.split('@')[0] || 'Valued Client';
      setUser({ name: displayName, email: email.trim(), provider: 'email' });
      showToast(`Welcome back, ${displayName}`);
    },
    [showToast]
  );

  const loginWithGoogle = useCallback(() => {
    const googleUser = {
      name: 'Adaora Okafor',
      email: 'adaora.okafor@gmail.com',
      provider: 'google',
    };
    setUser(googleUser);
    showToast(`Signed in as ${googleUser.name}`);
  }, [showToast]);

  const logout = useCallback(() => {
    setUser(null);
    showToast('Signed out');
  }, [showToast]);

  const updateUserProfile = useCallback(
    (updates) => {
      setUser((prev) => (prev ? { ...prev, ...updates } : prev));
      showToast('Profile updated');
    },
    [showToast]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountRate = promoCode ? PROMO_CODES[promoCode] || 0 : 0;
  const discountAmount = Math.round(subtotal * discountRate);
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const estimatedDelivery =
    cart.length === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const total = afterDiscount + estimatedDelivery;

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        subtotal,
        promoCode,
        discountAmount,
        estimatedDelivery,
        total,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyPromo,
        removePromo,
        wishlist,
        toggleWishlist,
        isWishlisted,
        clearWishlist,
        user,
        loginWithEmail,
        loginWithGoogle,
        logout,
        updateUserProfile,
        showToast,
        toastMessage,
      }}
    >
      {children}
      {toastMessage && (
        <div className="jal-toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
