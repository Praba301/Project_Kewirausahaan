/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, Product, CartItem, TrashDeposit, TransactionInfo, NotificationItem, ScreenType } from './types';
import { INITIAL_DEPOSITS, INITIAL_TRANSACTIONS, INITIAL_NOTIFICATIONS } from './data';

interface AppContextType {
  currentScreen: ScreenType;
  prevScreen: ScreenType | null;
  user: User;
  cart: CartItem | null;
  selectedProduct: Product | null;
  deposits: TrashDeposit[];
  transactions: TransactionInfo[];
  notifications: NotificationItem[];
  navigate: (screen: ScreenType) => void;
  login: (email: string) => boolean;
  register: (data: Partial<User>) => void;
  addDeposit: (deposit: Omit<TrashDeposit, 'id' | 'status' | 'date' | 'time'>) => void;
  purchaseProduct: (product: Product, qty: number, paymentMethod: 'cash' | 'points') => void;
  confirmCheckout: () => void;
  updateUser: (data: Partial<User>) => void;
  markNotificationAsRead: (id: string) => void;
  selectProduct: (product: Product) => void;
  setCart: (cart: CartItem | null) => void;
  logout: () => void;
  hasOnboarded: boolean;
  finishOnboarding: () => void;
}

const defaultUser: User = {
  id: 'usr-1',
  name: 'Aris Setiawan',
  email: 'aris.setiawan@email.com',
  phone: '+62 812 3456 7890',
  address: 'Jl. Malioboro No. 12, Sosromenduran, Gedong Tengen, Yogyakarta',
  district: 'Depok',
  village: 'Caturtunggal',
  zipCode: '55271',
  points: 2450, // Starts with some points like in the screen
  totalTrashKg: 42,
  totalDeposits: 15
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('onboarding');
  const [prevScreen, setPrevScreen] = useState<ScreenType | null>(null);
  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem('ecowaste_user');
    return saved ? JSON.parse(saved) : defaultUser;
  });
  const [cart, setCartState] = useState<CartItem | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [deposits, setDeposits] = useState<TrashDeposit[]>(() => {
    const saved = localStorage.getItem('ecowaste_deposits');
    return saved ? JSON.parse(saved) : INITIAL_DEPOSITS;
  });
  const [transactions, setTransactions] = useState<TransactionInfo[]>(() => {
    const saved = localStorage.getItem('ecowaste_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('ecowaste_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });
  const [hasOnboarded, setHasOnboarded] = useState<boolean>(() => {
    return localStorage.getItem('ecowaste_onboarded') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('ecowaste_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('ecowaste_deposits', JSON.stringify(deposits));
  }, [deposits]);

  useEffect(() => {
    localStorage.setItem('ecowaste_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('ecowaste_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    if (hasOnboarded) {
      localStorage.setItem('ecowaste_onboarded', 'true');
    }
  }, [hasOnboarded]);

  const navigate = (screen: ScreenType) => {
    setPrevScreen(currentScreen);
    setCurrentScreen(screen);
  };

  const login = (email: string): boolean => {
    // Mock login - if email is the registered one, keep user. Otherwise overwrite name
    if (email.toLowerCase() === user.email.toLowerCase()) {
      navigate('home');
      return true;
    } else {
      // Create customizable user
      const namePart = email.split('@')[0];
      setUser(prev => ({
        ...prev,
        email: email,
        name: namePart.charAt(0).toUpperCase() + namePart.slice(1)
      }));
      navigate('home');
      return true;
    }
  };

  const register = (data: Partial<User>) => {
    const registeredUser: User = {
      id: `usr-${Date.now()}`,
      name: data.name || 'User Baru',
      email: data.email || 'userbaru@email.com',
      phone: data.phone || '081234567890',
      address: data.address || 'Jl. Kaliurang No. 45',
      district: data.district || 'Depok',
      village: data.village || 'Caturtunggal',
      zipCode: data.zipCode || '55281',
      points: 100, // starting bonus!
      totalTrashKg: 0,
      totalDeposits: 0
    };
    setUser(registeredUser);
    navigate('home');
  };

  const addDeposit = (deposit: Omit<TrashDeposit, 'id' | 'status' | 'date' | 'time'>) => {
    const dateObj = new Date();
    const formattedDate = dateObj.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
    const formattedTime = dateObj.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    }).replace('.', ':');

    const newDep: TrashDeposit = {
      ...deposit,
      id: `dep-${Date.now()}`,
      status: 'Diproses', // Wait for verified
      date: formattedDate,
      time: formattedTime
    };

    setDeposits(prev => [newDep, ...prev]);

    // Instant verification simulation
    setTimeout(() => {
      setDeposits(prevDeps =>
        prevDeps.map(d => {
          if (d.id === newDep.id) {
            // Update user balance!
            setUser(prevUser => ({
              ...prevUser,
              points: prevUser.points + newDep.pointsEarned,
              totalTrashKg: Number((prevUser.totalTrashKg + newDep.weight).toFixed(1)),
              totalDeposits: prevUser.totalDeposits + 1
            }));

            // Add Transactions
            const newTrx: TransactionInfo = {
              id: `trx-${Date.now()}`,
              title: `Setor ${d.type}`,
              date: `${formattedDate} • ${formattedTime}`,
              pointsChange: newDep.pointsEarned,
              type: 'setor'
            };
            setTransactions(prevTrxs => [newTrx, ...prevTrxs]);

            // Add Notification
            const newNotif: NotificationItem = {
              id: `notif-${Date.now()}`,
              title: `Verifikasi Setor Berhasil!`,
              message: `Petugas telah memverifikasi setoran sampah seberat ${d.weight}kg. Poin sebesar ${newDep.pointsEarned} EP berhasil masuk ke dompet Anda.`,
              time: 'Baru saja',
              isRead: false,
              type: 'setor'
            };
            setNotifications(prevNotifs => [newNotif, ...prevNotifs]);

            return { ...d, status: 'Berhasil' };
          }
          return d;
        })
      );
    }, 4500);

    navigate('home');
  };

  const purchaseProduct = (product: Product, qty: number, paymentMethod: 'cash' | 'points') => {
    setCartState({
      id: product.id,
      product,
      quantity: qty,
      paymentMethod
    });
    navigate('checkout');
  };

  const confirmCheckout = () => {
    if (!cart) return;

    const pointsCost = cart.paymentMethod === 'points' ? cart.product.pointsPrice * cart.quantity : 0;
    
    setUser(prevUser => ({
      ...prevUser,
      points: Math.max(0, prevUser.points - pointsCost)
    }));

    // Add Transactions
    const dateObj = new Date();
    const formattedDate = dateObj.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
    const formattedTime = dateObj.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    }).replace('.', ':');

    const newTrx: TransactionInfo = {
      id: `trx-${Date.now()}`,
      title: `Beli ${cart.product.name} (x${cart.quantity})`,
      date: `${formattedDate} • ${formattedTime}`,
      pointsChange: -pointsCost,
      type: 'shop'
    };
    setTransactions(prev => [newTrx, ...prev]);

    // Notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: `Pemesanan Berhasil`,
      message: `Selamat, pemesanan ${cart.product.name} (x${cart.quantity}) sedang diproses oleh kurir kami. Terima kasih telah berkontribusi!`,
      time: 'Baru saja',
      isRead: false,
      type: 'shipping'
    };
    setNotifications(prev => [newNotif, ...prev]);

    navigate('success');
  };

  const updateUser = (data: Partial<User>) => {
    setUser(old => ({ ...old, ...data }));
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const selectProduct = (product: Product) => {
    setSelectedProduct(product);
    navigate('product-detail');
  };

  const setCart = (cartItem: CartItem | null) => {
    setCartState(cartItem);
  };

  const logout = () => {
    localStorage.removeItem('ecowaste_user');
    localStorage.removeItem('ecowaste_deposits');
    localStorage.removeItem('ecowaste_transactions');
    localStorage.removeItem('ecowaste_notifications');
    setUser(defaultUser);
    setCartState(null);
    setSelectedProduct(null);
    setDeposits(INITIAL_DEPOSITS);
    setTransactions(INITIAL_TRANSACTIONS);
    setNotifications(INITIAL_NOTIFICATIONS);
    navigate('login');
  };

  const finishOnboarding = () => {
    setHasOnboarded(true);
    navigate('login');
  };

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        prevScreen,
        user,
        cart,
        selectedProduct,
        deposits,
        transactions,
        notifications,
        navigate,
        login,
        register,
        addDeposit,
        purchaseProduct,
        confirmCheckout,
        updateUser,
        markNotificationAsRead,
        selectProduct,
        setCart,
        logout,
        hasOnboarded,
        finishOnboarding
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
