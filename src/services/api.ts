import { MAMIO_PRODUCTS, MamioProduct } from '../data/products/products';

/**
 * Frontend-only service abstraction structured for drop-in backend API integration.
 * Replace mock implementations with fetch(`${API_BASE_URL}/...`) once backend APIs exist.
 */
export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || '',
  isMockMode: import.meta.env.VITE_ENABLE_MOCK_ECOMMERCE !== 'false',
};

export interface DemoOrderItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cod';

export interface DemoOrder {
  id: string;
  createdAt: string;
  status: 'Order Placed (Demo)' | 'Packed at Mamio Studio (Demo)' | 'In Transit (Demo)' | 'Delivered (Demo)';
  items: DemoOrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: PaymentMethod;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  isGuest: boolean;
}

const ORDERS_STORAGE_KEY = 'mamio_demo_orders_v1';

export const productsService = {
  getAll(): MamioProduct[] {
    return MAMIO_PRODUCTS;
  },
  getFeatured(): MamioProduct[] {
    return MAMIO_PRODUCTS.filter((p) => p.featured);
  },
  getBySlug(slug: string): MamioProduct | undefined {
    return MAMIO_PRODUCTS.find((p) => p.slug === slug);
  },
};

export const ordersService = {
  getAll(): DemoOrder[] {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (!raw) return getSeededDemoOrders();
      const parsed = JSON.parse(raw) as DemoOrder[];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : getSeededDemoOrders();
    } catch {
      return getSeededDemoOrders();
    }
  },
  create(order: Omit<DemoOrder, 'id' | 'createdAt' | 'status'>): DemoOrder {
    const existing = this.getAll();
    const newOrder: DemoOrder = {
      ...order,
      id: `MAMIO-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      status: 'Order Placed (Demo)',
    };
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([newOrder, ...existing]));
    } catch {
      // Ignore quota errors in private browsing
    }
    return newOrder;
  },
};

function getSeededDemoOrders(): DemoOrder[] {
  return [
    {
      id: 'MAMIO-482910',
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'In Transit (Demo)',
      items: [
        {
          productId: 'prod-town-box-07',
          slug: 'mamio-town-six-friends-discovery-box',
          name: 'Mamio Town Six Friends Collection',
          price: 1399,
          quantity: 1,
          image: '/assets/logo/Logo.webp',
        },
      ],
      subtotal: 1399,
      shipping: 0,
      total: 1399,
      paymentMethod: 'upi',
      customerName: 'Demo Parent Account',
      customerEmail: 'parent.demo@mamio.example',
      shippingAddress: '14 Blossom Lane, Mamio Demo Residency, Bengaluru 560001',
      isGuest: false,
    },
  ];
}
