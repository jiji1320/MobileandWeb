import { Order, Product, Customer } from './types';

export const MOCK_ORDERS: Order[] = [
  {
    id: '#ORD-99821',
    customer: { name: 'Jordan D. Fletcher', email: 'jordan@example.com', initials: 'JD' },
    product: { 
      name: 'AeroMax Elite V2', 
      size: 'US 10.5', 
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=200' 
    },
    date: 'Oct 24, 2023',
    price: 245.00,
    status: 'Pending',
  },
  {
    id: '#ORD-99820',
    customer: { name: 'Sarah K. Miller', email: 'sarah@example.com', initials: 'SK' },
    product: { 
      name: 'Retro Cloud High', 
      size: 'US 8.0', 
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=200' 
    },
    date: 'Oct 23, 2023',
    price: 310.00,
    status: 'Shipped',
  },
  {
    id: '#ORD-99819',
    customer: { name: 'Ray Wilson', email: 'ray@example.com', initials: 'RW' },
    product: { 
      name: 'Volt Strike XT', 
      size: 'US 11.0', 
      image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=200' 
    },
    date: 'Oct 23, 2023',
    price: 185.00,
    status: 'Delivered',
  },
  {
    id: '#ORD-99818',
    customer: { name: 'Marcus Aurelio', email: 'marcus@example.com', initials: 'MA' },
    product: { 
      name: 'Luxury Court Low', 
      size: 'US 9.5', 
      image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=200' 
    },
    date: 'Oct 22, 2023',
    price: 540.00,
    status: 'Pending',
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    brand: 'NIKE X OFF-WHITE',
    name: 'AIR JORDAN 1 RETRO HIGH',
    price: 1450.00,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400',
    tag: 'HYPE RELEASE',
    sku: 'NK-AJ1-OW'
  },
  {
    id: '2',
    brand: 'ADIDAS YEEZY',
    name: "BOOST 350 V2 'BELUGA'",
    price: 420.00,
    stock: 3,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=400',
    tag: 'LOW STOCK',
    sku: 'AD-YZY-350'
  },
  {
    id: '3',
    brand: 'NEW BALANCE',
    name: '990v5 MADE IN USA',
    price: 185.00,
    stock: 84,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=400',
    tag: 'RESTOCK',
    sku: 'NB-990-V5'
  }
];

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: '1',
    name: 'Julianne DeSilva',
    email: 'julianne.d@gmail.com',
    initials: 'JD',
    ltv: 12450.00,
    ordersCount: 42,
    lastPurchase: '2 Days ago',
    status: 'VVIP'
  },
  {
    id: '2',
    name: 'Marcus Holloway',
    email: 'holloway.m@tech.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    ltv: 8920.50,
    ordersCount: 28,
    lastPurchase: 'Oct 14, 2023',
    status: 'Loyal'
  },
  {
    id: '3',
    name: 'Sarah Koenig',
    email: 'skoenig@podcast.fm',
    initials: 'SK',
    ltv: 7310.00,
    ordersCount: 19,
    lastPurchase: 'Oct 12, 2023',
    status: 'Loyal'
  }
];

export const SALES_DATA = [
  { name: '01 MAY', value: 3000 },
  { name: '08 MAY', value: 2000 },
  { name: '15 MAY', value: 4500 },
  { name: '22 MAY', value: 2800 },
  { name: '29 MAY', value: 6000 },
];
