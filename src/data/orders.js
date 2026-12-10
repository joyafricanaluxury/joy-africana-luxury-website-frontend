const ORDERS_KEY = 'joy_africana_orders';

export const SAMPLE_ORDERS = [
  {
    id: 'sample-1042',
    orderNumber: 'JAL-2026-1042',
    date: '2026-12-05T14:20:00.000Z',
    status: 'Delivered',
    customer: {
      fullName: 'Adaora Okafor',
      email: 'adaora.okafor@gmail.com',
      phone: '+234 803 456 7890',
    },
    deliveryMethod: 'Doorstep Delivery',
    shippingAddress: {
      country: 'Nigeria',
      state: 'FCT (Abuja)',
      city: 'Abuja',
      region: 'Lugbe',
      streetAddress: 'Plot 18, River Park Estate, Airport Road',
      notes: 'Call on arrival at the estate gate',
    },
    estimatedDelivery: '1–2 Business Days',
    paymentMethod: 'Payment Gateway',
    items: [
      {
        id: 'adanna-silk-slip-dress',
        slug: 'adanna-silk-slip-dress',
        name: 'Adanna Draped Silk Slip Dress',
        category: 'Clothes',
        price: 145000,
        image:
          'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80',
        selectedColor: 'Obsidian Black',
        selectedSize: 'M',
        quantity: 1,
      },
      {
        id: 'invisible-hold-body-glue',
        slug: 'invisible-hold-body-glue',
        name: 'Invisible-Hold Couture Body Glue',
        category: 'Body Glue',
        price: 22500,
        image:
          'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80',
        selectedColor: null,
        selectedSize: null,
        quantity: 1,
      },
    ],
    subtotal: 167500,
    deliveryFee: 2500,
    total: 170000,
  },
  {
    id: 'sample-1038',
    orderNumber: 'JAL-2026-1038',
    date: '2026-12-08T10:15:00.000Z',
    status: 'Processing',
    customer: {
      fullName: 'Adaora Okafor',
      email: 'adaora.okafor@gmail.com',
      phone: '+234 803 456 7890',
    },
    deliveryMethod: 'Doorstep Delivery',
    shippingAddress: {
      country: 'Nigeria',
      state: 'FCT (Abuja)',
      city: 'Abuja',
      region: 'Wuse',
      streetAddress: '24 Aminu Kano Crescent, Wuse II',
      notes: '',
    },
    estimatedDelivery: '1–2 Business Days',
    paymentMethod: 'Payment Gateway',
    items: [
      {
        id: 'zuri-structured-mini-bag',
        slug: 'zuri-structured-mini-bag',
        name: 'Zuri Structured Leather Mini Bag',
        category: 'Bags',
        price: 165000,
        image:
          'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=80',
        selectedColor: 'Bone',
        selectedSize: null,
        quantity: 1,
      },
    ],
    subtotal: 165000,
    deliveryFee: 4000,
    total: 169000,
  },
];

export function getOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return parsed.length > 0 ? parsed : SAMPLE_ORDERS;
  } catch {
    return SAMPLE_ORDERS;
  }
}

export function getOrderByNumber(orderNumber) {
  const orders = getOrders();
  return (
    orders.find((o) => o.orderNumber === orderNumber) ||
    SAMPLE_ORDERS.find((o) => o.orderNumber === orderNumber) ||
    null
  );
}
