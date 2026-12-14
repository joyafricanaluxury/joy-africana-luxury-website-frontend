import { createContext, useContext, useState, useEffect } from 'react';
import { apiFetch, resolveImageUrl } from '../services/api';

const StoreBootstrapContext = createContext({
  categories: [],
  deliveryZones: [],
  storeSettings: {
    pickupEnabled: true,
    pickupAddress:
      'Mercigold Plaza, opposite Jedo Housing Estate, Lugbe, Airport Road, Abuja, Nigeria',
    pickupFee: 0,
    pickupInstructions: '',
    whatsappNumber: '+2348119038735',
    instagramHandle: '@shopjoyafricana',
    tiktokHandle: '@joyafricanaluxury',
  },
  loading: true,
});

export function StoreBootstrapProvider({ children }) {
  const [bootstrap, setBootstrap] = useState({
    categories: [],
    deliveryZones: [],
    storeSettings: {
      pickupEnabled: true,
      pickupAddress:
        'Mercigold Plaza, opposite Jedo Housing Estate, Lugbe, Airport Road, Abuja, Nigeria',
      pickupFee: 0,
      pickupInstructions: '',
      whatsappNumber: '+2348119038735',
      instagramHandle: '@shopjoyafricana',
      tiktokHandle: '@joyafricanaluxury',
    },
    loading: true,
  });

  useEffect(() => {
    let cancelled = false;
    apiFetch('/api/store/bootstrap')
      .then((res) => {
        if (cancelled) return;
        const categories = (res?.categories || []).map((c) => ({
          ...c,
          image: resolveImageUrl(c.imageUrl),
          subCategories: (c.subCategories || []).map((s) => ({
            ...s,
            image: resolveImageUrl(s.imageUrl),
          })),
        }));
        setBootstrap({
          categories,
          deliveryZones: res?.deliveryZones || [],
          storeSettings: res?.storeSettings || {
            pickupEnabled: true,
            pickupAddress:
              'Mercigold Plaza, opposite Jedo Housing Estate, Lugbe, Airport Road, Abuja, Nigeria',
            pickupFee: 0,
            pickupInstructions: '',
            whatsappNumber: '+2348119038735',
            instagramHandle: '@shopjoyafricana',
            tiktokHandle: '@joyafricanaluxury',
          },
          loading: false,
        });
      })
      .catch(() => {
        if (!cancelled) {
          setBootstrap((prev) => ({ ...prev, loading: false }));
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <StoreBootstrapContext.Provider value={bootstrap}>
      {children}
    </StoreBootstrapContext.Provider>
  );
}

export function useStoreBootstrap() {
  return useContext(StoreBootstrapContext);
}
