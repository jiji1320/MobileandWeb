export enum View {
  OVERVIEW = 'overview',
  LIVE_DROPS = 'live_drops',
  STOCKROOM = 'stockroom',
  ANALYTICS = 'analytics',
  ORDERS = 'orders',
  CUSTOMERS = 'customers',
}

export interface Order {
  id: string;
  customer: {
    name: string;
    email: string;
    avatar?: string;
    initials?: string;
  };
  product: {
    name: string;
    size: string;
    image: string;
  };
  date: string;
  price: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Processing';
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  price: number;
  stock: number;
  image: string;
  tag?: string;
  sku: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  initials?: string;
  ltv: number;
  ordersCount: number;
  lastPurchase: string;
  status: 'VVIP' | 'Loyal' | 'Active';
}
