/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  district: string;
  village: string;
  zipCode: string;
  points: number;
  totalTrashKg: number;
  totalDeposits: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  pointsPrice: number;
  image: string;
  description: string;
  tags: string[];
  isRecycled: boolean;
  isSale: boolean;
  ecoImpact: number;
  origin: string;
}

export interface CartItem {
  id: string; // matches product id
  product: Product;
  quantity: number;
  paymentMethod: 'cash' | 'points';
}

export interface TrashDeposit {
  id: string;
  type: string;
  weight: number;
  pointsEarned: number;
  date: string;
  time: string;
  method: 'pickup' | 'dropoff';
  status: 'Berhasil' | 'Diproses';
  image?: string;
  address?: string;
}

export interface TransactionInfo {
  id: string;
  title: string;
  date: string;
  pointsChange: number; // positive for earn, negative for spend
  type: 'setor' | 'shop' | 'referral';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  type: 'redeem' | 'shipping' | 'setor';
}

export type ScreenType =
  | 'onboarding'
  | 'login'
  | 'register'
  | 'forgot-password'
  | 'home'
  | 'setor'
  | 'shop'
  | 'product-detail'
  | 'checkout'
  | 'success'
  | 'profile'
  | 'edit-profile'
  | 'change-password'
  | 'setor-history'
  | 'order-history'
  | 'notifications';

export interface AppState {
  currentScreen: ScreenType;
  prevScreen: ScreenType | null;
  user: User;
  cart: CartItem | null; // active checkout item
  selectedProduct: Product | null;
  deposits: TrashDeposit[];
  transactions: TransactionInfo[];
  notifications: NotificationItem[];
}
