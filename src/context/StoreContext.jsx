import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  apiFetch,
  clearCustomerSession,
  getCustomerToken,
  resolveImageUrl,
  setCustomerSession,
} from '../services/api';

const StoreContext = createContext(null);

const CART_KEY = 'joy_africana_bag';
const WISHLIST_KEY = 'joy_africana_wishlist';
const PROMO_KEY = 'jal_promo';
const USER_KEY = 'joy_africana_user';

export const FREE_SHIPPING_THRESHOLD = 250000;
export const STANDARD_SHIPPING_FEE = 5000;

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
  const [bagBannerAlert, setBagBannerAlert] = useState('');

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

  useEffect(() => {
    if (!getCustomerToken()) return;
    let cancelled = false;
    apiFetch('/api/account/me')
      .then((res) => {
        if (cancelled) return;
        if (res?.user) {
          const mergedUser = {
            ...res.user,
            savedDeliveryZone: res.savedDeliveryZone || null,
          };
          setUser(mergedUser);
        }
        if (Array.isArray(res?.wishlistProductIds)) {
          setWishlist(res.wishlistProductIds);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = useCallback(
    (
      product,
      {
        quantity = 1,
        selectedColor = null,
        selectedSize = null,
        colourId = null,
        colourHex = null,
        sizeId = null,
        variantId = null,
        unitPrice = null,
        imageUrl = null,
      } = {}
    ) => {
      const pid = product.id || product.productId;
      const resolvedPrice = Number(
        unitPrice ?? product.resolvedPrice ?? product.fallbackPrice ?? product.price ?? 0
      );
      const resolvedImage = resolveImageUrl(
        imageUrl || product.image || product.defaultImages?.[0] || ''
      );

      setCart((prev) => {
        const idx = prev.findIndex(
          (item) =>
            (item.productId || item.id) === pid &&
            (item.colourId ?? null) === (colourId ?? null) &&
            (item.sizeId ?? null) === (sizeId ?? null) &&
            (item.colourName ?? item.selectedColor ?? null) ===
              (selectedColor ?? null) &&
            (item.sizeLabel ?? item.selectedSize ?? null) ===
              (selectedSize ?? null)
        );
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: updated[idx].quantity + quantity,
            unitPrice: resolvedPrice,
            price: resolvedPrice,
            inStock: true,
          };
          return updated;
        }
        return [
          ...prev,
          {
            id: pid,
            productId: pid,
            variantId,
            colourId,
            colourName: selectedColor,
            colourHex,
            sizeId,
            sizeLabel: selectedSize,
            selectedColor,
            selectedSize,
            name: product.name,
            slug: product.slug,
            category: product.category || '',
            imageUrl: resolvedImage,
            image: resolvedImage,
            unitPrice: resolvedPrice,
            price: resolvedPrice,
            quantity,
            inStock: true,
          },
        ];
      });
      setBagBannerAlert('');
      showToast(`Added "${product.name}" to your bag`);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    (id, selectedColor, selectedSize, nextQty) => {
      setCart((prev) =>
        prev
          .map((item) => {
            const matchId = (item.productId || item.id) === id;
            const matchColor =
              (item.colourName ?? item.selectedColor ?? null) ===
              (selectedColor ?? null);
            const matchSize =
              (item.sizeLabel ?? item.selectedSize ?? null) ===
              (selectedSize ?? null);
            if (matchId && matchColor && matchSize) {
              return { ...item, quantity: nextQty };
            }
            return item;
          })
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const removeFromCart = useCallback((id, selectedColor, selectedSize) => {
    setCart((prev) =>
      prev.filter((item) => {
        const matchId = (item.productId || item.id) === id;
        const matchColor =
          (item.colourName ?? item.selectedColor ?? null) ===
          (selectedColor ?? null);
        const matchSize =
          (item.sizeLabel ?? item.selectedSize ?? null) ===
          (selectedSize ?? null);
        return !(matchId && matchColor && matchSize);
      })
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
    setBagBannerAlert('');
  }, []);

  const syncCartFromValidation = useCallback((validatedItems) => {
    if (!Array.isArray(validatedItems)) return;
    setCart((prev) =>
      prev.map((item) => {
        const pid = item.productId || item.id;
        const match = validatedItems.find(
          (v) =>
            v.productId === pid &&
            (v.colourId ?? null) === (item.colourId ?? null) &&
            (v.sizeId ?? null) === (item.sizeId ?? null)
        );
        if (!match) return item;
        const isAvailable = Boolean(match.exists && match.inStock);
        const nextPrice = Number(match.currentPrice ?? item.unitPrice ?? item.price ?? 0);
        const nextImg = match.imageUrl ? resolveImageUrl(match.imageUrl) : item.imageUrl || item.image;
        return {
          ...item,
          name: match.name || item.name,
          slug: match.slug || item.slug,
          unitPrice: nextPrice,
          price: nextPrice,
          imageUrl: nextImg,
          image: nextImg,
          inStock: isAvailable,
        };
      })
    );
  }, []);

  const markUnavailableItems = useCallback((unavailableItems) => {
    if (!Array.isArray(unavailableItems) || unavailableItems.length === 0) return;
    setCart((prev) =>
      prev.map((item) => {
        const pid = item.productId || item.id;
        const isUnavail = unavailableItems.some(
          (u) =>
            u.productId === pid &&
            (u.colourId ?? null) === (item.colourId ?? null) &&
            (u.sizeId ?? null) === (item.sizeId ?? null)
        );
        return isUnavail ? { ...item, inStock: false } : item;
      })
    );
  }, []);

  const toggleWishlist = useCallback(
    async (productId) => {
      const exists = wishlist.includes(productId);
      setWishlist((prev) =>
        exists ? prev.filter((id) => id !== productId) : [...prev, productId]
      );
      showToast(exists ? 'Removed from Wishlist' : 'Saved to Wishlist');

      if (getCustomerToken()) {
        try {
          if (exists) {
            await apiFetch(`/api/account/wishlist/${productId}`, {
              method: 'DELETE',
            });
          } else {
            await apiFetch(`/api/account/wishlist/${productId}`, {
              method: 'POST',
            });
          }
        } catch {
          // ignore network error on optimistic toggle
        }
      }
    },
    [wishlist, showToast]
  );

  const isInWishlist = useCallback(
    (productId) => wishlist.includes(productId),
    [wishlist]
  );

  const clearWishlist = useCallback(async () => {
    const previous = [...wishlist];
    setWishlist([]);
    showToast('Wishlist cleared');
    if (getCustomerToken() && previous.length > 0) {
      await Promise.allSettled(
        previous.map((pid) =>
          apiFetch(`/api/account/wishlist/${pid}`, { method: 'DELETE' })
        )
      );
    }
  }, [wishlist, showToast]);

  const login = useCallback((userData, token = null) => {
    if (token) {
      setCustomerSession(token, userData);
    }
    setUser(userData);
  }, []);

  const loginWithToken = useCallback(
    async (token, userData) => {
      setCustomerSession(token, userData);
      setUser(userData);

      const guestWishlist = readStorage(WISHLIST_KEY, []);
      try {
        if (Array.isArray(guestWishlist) && guestWishlist.length > 0) {
          const res = await apiFetch('/api/account/wishlist/sync', {
            method: 'POST',
            body: JSON.stringify({ productIds: guestWishlist }),
          });
          if (Array.isArray(res?.wishlistProductIds)) {
            setWishlist(res.wishlistProductIds);
          }
        } else {
          const me = await apiFetch('/api/account/me');
          if (Array.isArray(me?.wishlistProductIds)) {
            setWishlist(me.wishlistProductIds);
          }
        }
      } catch {
        // ignore sync failure
      }
    },
    []
  );

  const updateUser = useCallback((updates) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...updates };
      localStorage.setItem(USER_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const logout = useCallback(() => {
    clearCustomerSession();
    setUser(null);
    showToast('Signed out');
  }, [showToast]);

  const applyPromoCode = useCallback(() => ({ ok: false, message: 'Promo codes are not active.' }), []);
  const removePromoCode = useCallback(() => setPromoCode(null), []);

  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const wishlistCount = wishlist.length;
  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.unitPrice ?? item.price ?? 0) * (item.quantity || 0),
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        promoCode,
        user,
        cartCount,
        wishlistCount,
        subtotal,
        discountAmount: 0,
        shippingFee: 0,
        bagBannerAlert,
        setBagBannerAlert,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        syncCartFromValidation,
        markUnavailableItems,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
        applyPromoCode,
        removePromoCode,
        login,
        loginWithToken,
        updateUser,
        logout,
        toastMessage,
        showToast,
      }}
    >
      {children}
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
