export interface Product {
  id: string;
  name: string;
  price: number;
  currency: string;
  image?: string;
  description?: string;
  quantity: number;
}

export enum GatewayType {
  STRIPE = 'STRIPE',
  PAYPAL = 'PAYPAL',
  RAZORPAY = 'RAZORPAY',
  COD = 'COD',
}

export interface SessionConfig {
  id: string;
  name: string;
  products: Product[];
  currency: string;
  gateways: GatewayType[];
  requireShipping: boolean;
  requirePhone: boolean;
  collectTax: boolean;
  taxRate: number;
  brandColor: string;
  logoUrl?: string;
  successUrl?: string;
  cancelUrl?: string;
  webhookUrl?: string;
}

export interface AISuggestion {
  id: string;
  type: 'optimization' | 'warning' | 'security' | 'ux';
  message: string;
  actionLabel?: string;
  field?: keyof SessionConfig | 'gateways' | 'products'; 
}

export interface DashboardStats {
  totalRevenue: number;
  activeSessions: number;
  conversionRate: number;
}
