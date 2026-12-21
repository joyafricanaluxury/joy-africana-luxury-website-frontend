import { API_BASE_URL, GOOGLE_CLIENT_ID } from '../config/env';

export const CUSTOMER_TOKEN_KEY = 'joy_africana_token';
export const CUSTOMER_USER_KEY = 'joy_africana_user';
export { GOOGLE_CLIENT_ID };

export function getCustomerToken() {
  return localStorage.getItem(CUSTOMER_TOKEN_KEY);
}

export function setCustomerSession(token, user) {
  if (token) localStorage.setItem(CUSTOMER_TOKEN_KEY, token);
  if (user) localStorage.setItem(CUSTOMER_USER_KEY, JSON.stringify(user));
}

export function clearCustomerSession() {
  localStorage.removeItem(CUSTOMER_TOKEN_KEY);
  localStorage.removeItem(CUSTOMER_USER_KEY);
}

export function resolveImageUrl(url) {
  if (!url) return '';
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('data:') ||
    url.startsWith('blob:')
  ) {
    return url;
  }
  if (url.startsWith('/')) {
    return `${API_BASE_URL}${url}`;
  }
  return url;
}

export function formatNaira(amount) {
  return `₦${Number(amount || 0).toLocaleString('en-NG')}`;
}

export class ApiError extends Error {
  constructor(message, status, code, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.data = data;
  }
}

export async function apiFetch(path, options = {}) {
  const token = getCustomerToken();
  const headers = new Headers(options.headers || {});

  if (!(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  let data = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    data = await response.json().catch(() => null);
  }

  if (!response.ok) {
    if (response.status === 401 && path.startsWith('/api/account')) {
      clearCustomerSession();
      if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    const message =
      (data && (data.message || data.error)) ||
      `Request failed with status ${response.status}`;
    const code = data && data.code ? data.code : undefined;
    throw new ApiError(message, response.status, code, data);
  }

  return data;
}

export function mapProductSummary(p) {
  const images = (p.defaultImages || p.images || []).map(resolveImageUrl);
  const rawSizes = p.sizes || [];
  const sizeObjects = rawSizes.map((s) =>
    typeof s === 'string' ? { id: null, label: s } : { id: s.id || null, label: s.label || s.sizeLabel || '' }
  );
  const sizes = sizeObjects.map((s) => s.label).filter(Boolean);
  const rawSubs = p.subCategories || [];

  return {
    ...p,
    price: Number(p.minPrice ?? p.fallbackPrice ?? p.price ?? 0),
    fallbackPrice: Number(p.fallbackPrice ?? p.price ?? 0),
    images,
    image: images[0] || '',
    colors: (p.colours || p.colors || []).map((c) => ({
      ...c,
      image: c.imageUrl ? resolveImageUrl(c.imageUrl) : undefined,
    })),
    sizes,
    sizeObjects,
    category: p.category?.name || p.category || '',
    categorySlug: p.category?.slug || p.categorySlug || '',
    subCategories: rawSubs.map((s) => (typeof s === 'string' ? s : s.name)),
    subCategorySlugs: rawSubs.map((s) => (typeof s === 'string' ? s : s.slug)),
  };
}
