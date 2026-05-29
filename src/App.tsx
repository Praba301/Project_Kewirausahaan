/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './AppContext';
import Onboarding from './components/Onboarding';
import Login from './components/Login';
import Register from './components/Register';
import ForgotPassword from './components/ForgotPassword';
import Home from './components/Home';
import SetorSampah from './components/SetorSampah';
import EcoPoints from './components/EcoPoints';
import EcoShop from './components/EcoShop';
import ProductDetail from './components/ProductDetail';
import Checkout from './components/Checkout';
import SuccessOverlay from './components/SuccessOverlay';
import Profile from './components/Profile';

function MainRouter() {
  const { currentScreen } = useApp();

  switch (currentScreen) {
    case 'onboarding':
      return <Onboarding />;
    case 'login':
      return <Login />;
    case 'register':
      return <Register />;
    case 'forgot-password':
      return <ForgotPassword />;
    case 'home':
      return <Home />;
    case 'setor':
      return <SetorSampah />;
    case 'shop':
      return <EcoShop />;
    case 'product-detail':
      return <ProductDetail />;
    case 'checkout':
      return <Checkout />;
    case 'success':
      return <SuccessOverlay />;
    case 'setor-history':
      return <EcoPoints />;
    case 'profile':
    case 'edit-profile':
    case 'change-password':
    case 'order-history':
    case 'notifications':
      return <Profile />;
    default:
      return <Onboarding />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-neutral-900 flex items-center justify-center p-0 md:p-6 select-none font-sans overflow-hidden">
        {/* Device Container Frame Simulation for premium preview look */}
        <div id="device-mock" className="w-full max-w-md h-full md:h-[840px] bg-white md:rounded-[40px] md:shadow-[0_24px_50px_rgba(0,0,0,0.3)] md:border-8 md:border-neutral-800 relative flex flex-col overflow-hidden">
          {/* Simulated Mobile Status bar Notch for authentic Yogyakarta design */}
          <div className="hidden md:flex absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-neutral-800 rounded-b-2xl z-50 items-center justify-around px-4 select-none">
            <span className="w-3 h-3 bg-neutral-900 rounded-full"></span>
            <span className="w-16 h-1.5 bg-neutral-950 rounded-full"></span>
            <span className="w-2.5 h-2.5 bg-brand-primary/20 rounded-full"></span>
          </div>

          <div className="flex-grow overflow-y-auto hide-scrollbar relative">
            <MainRouter />
          </div>
        </div>
      </div>
    </AppProvider>
  );
}
