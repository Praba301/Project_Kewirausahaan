/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { PRODUCTS } from '../data';
import { Bell, ShoppingCart, ArrowLeft, Star, Recycle, ShoppingBag, Coins } from 'lucide-react';

type TabType = 'Semua' | 'Terbaru' | 'Terlaris' | 'Promo';

export default function EcoShop() {
  const { navigate, selectProduct, user, purchaseProduct } = useApp();
  const [activeTab, setActiveTab] = useState<TabType>('Semua');
  const [cartSuccessId, setCartSuccessId] = useState<string | null>(null);

  // Group items by active tab filters
  const filteredProducts = PRODUCTS.filter(p => {
    if (activeTab === 'Semua') return true;
    if (activeTab === 'Terbaru') return !p.isSale;
    if (activeTab === 'Terlaris') return p.price > 20000;
    if (activeTab === 'Promo') return p.isSale;
    return true;
  });

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.stopPropagation(); // prevent opening product details
    
    // Select this product & load checkout direct
    purchaseProduct(product, 1, 'points');
  };

  return (
    <div className="min-h-screen bg-brand-surface text-brand-on-surface max-w-md mx-auto w-full pb-32 select-none">
      {/* Top App bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-5 h-16 flex justify-between items-center border-b border-brand-outline-variant/20 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('home')}
            className="w-10 h-10 -ml-2 flex items-center justify-center hover:bg-brand-surface-container rounded-full active:scale-95 transition-all text-brand-primary"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-base font-bold text-brand-primary">EcoShop</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('order-history')}
            className="w-10 h-10 flex items-center justify-center hover:bg-brand-surface-container rounded-full active:scale-95 transition-all duration-100 text-brand-primary"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate('notifications')}
            className="w-10 h-10 flex items-center justify-center hover:bg-brand-surface-container rounded-full active:scale-95 transition-all duration-100 text-brand-primary"
          >
            <Bell className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="pb-8 space-y-6">
        
        {/* Full-width Hero Featured Banner with overlay claim button */}
        <section className="px-5 mt-4">
          <div
            onClick={() => selectProduct(PRODUCTS.find(p => p.id === 'ecogift-set') || PRODUCTS[3])}
            className="relative w-full h-44 rounded-2xl overflow-hidden shadow-md group cursor-pointer"
          >
            <img
              alt="Eco-friendly curated Gift Set studio portrait"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnHKdH-ck2c5GVAjtPF-mt8ra7HKc2Y9n7xYhhDgU7BK35txKgKm0Qr-zmPyd55IyxkaX_HgeUCqIqmSuEvcbX9j4xX6nKZi0qSpvqXVCbm3Tzl8ZSgZ5vs7M9jJ75Pc2UG9c3BqcoDtBAQTZpQpp1y4ptXC56u8oo3c3pQ-cnWM2yZY_w8fwyyci5MTircwZeqPyJdil-woMtH8usmi8JZ2S-TnNaG8dzkPp1fcEVY_EloysWD5sUMVMStRzNF1XmH4JpyO9YBoD--"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
            />
            
            {/* Gradient Overlay text */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/85 to-transparent flex flex-col justify-center p-6 text-white">
              <span className="bg-brand-secondary-container text-brand-on-secondary-container text-[10px] font-black uppercase px-2.5 py-1 rounded-full w-fit mb-2">
                Featured Bundle
              </span>
              <h2 className="font-extrabold text-lg leading-tight mb-0.5">EcoGift Set</h2>
              <p className="text-xs opacity-90 font-medium mb-3">Complete sustainable starter kit</p>
              
              <div className="flex items-center gap-3">
                <span className="font-black text-sm">Rp 45.000</span>
                <button className="bg-white text-brand-primary px-4 py-1.5 rounded-full text-2xs font-extrabold shadow-sm active:scale-95 transition-all">
                  Claim Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Tab scrolling selection */}
        <section>
          <div className="flex gap-3 px-5 overflow-x-auto hide-scrollbar">
            {(['Semua', 'Terbaru', 'Terlaris', 'Promo'] as TabType[]).map(tab => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all active:scale-95 cursor-pointer ${
                    isActive
                      ? 'bg-brand-primary text-white shadow-sm'
                      : 'bg-brand-surface-container-low text-brand-on-surface-variant hover:bg-brand-surface-container'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </section>

        {/* Products Grid layout */}
        <section className="px-5 grid grid-cols-2 gap-4">
          {filteredProducts.map(product => {
            return (
              <div
                key={product.id}
                onClick={() => selectProduct(product)}
                className="bg-white rounded-2xl flex flex-col group overflow-hidden border border-brand-surface-container shadow-sm hover:shadow-md transition-shadow cursor-pointer relative"
              >
                {/* Product image covers */}
                <div className="relative h-36 w-full overflow-hidden bg-brand-surface-container-low">
                  <img
                    alt={product.name}
                    src={product.image}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.isRecycled && (
                    <span className="absolute top-2 left-2 bg-brand-secondary-container/90 backdrop-blur-sm text-brand-on-secondary-container text-[9px] font-black uppercase px-2 py-0.5 rounded-full">
                      Recycled
                    </span>
                  )}
                  {product.isSale && (
                    <span className="absolute top-2 right-2 bg-red-500 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-full">
                      Sale
                    </span>
                  )}
                </div>

                <div className="p-3 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-brand-on-surface font-extrabold text-xs truncate max-w-full leading-tight">
                      {product.name}
                    </h3>
                    <div className="mt-1 flex flex-col leading-none">
                      <span className="text-brand-primary font-black text-sm">
                        Rp {product.price.toLocaleString('id-ID')}
                      </span>
                      <span className="text-brand-tertiary font-bold text-[10px] flex items-center gap-1 mt-1 leading-none">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {product.pointsPrice.toLocaleString('id-ID')} pts
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => handleAddToCart(e, product)}
                    className="mt-3.5 w-full py-2.5 rounded-full bg-brand-secondary-container hover:bg-brand-primary hover:text-white text-brand-on-secondary-container transition-all text-xs font-bold cursor-pointer"
                  >
                    Beli / Redeem
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        {/* Balance Status Banner foot of list */}
        <section className="px-5">
          <div className="bg-brand-tertiary-container text-white rounded-2xl p-4.5 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-primary-fixed-dim/20 flex items-center justify-center text-brand-primary-fixed">
                <Star className="w-5 h-5 fill-current" />
              </div>
              <div>
                <p className="text-[10px] text-white/80 font-bold uppercase leading-none">Saldo Poin Kamu</p>
                <p className="text-base font-black leading-tight mt-1">
                  {user.points.toLocaleString('id-ID')} Pts
                </p>
              </div>
            </div>
            
            <button
              onClick={() => navigate('setor-history')}
              className="text-white hover:text-brand-on-primary font-bold text-xs bg-white/20 hover:bg-white/25 px-4.5 py-1.5 rounded-full backdrop-blur-md active:scale-95 transition-all border border-white/10 outline-none"
            >
              Log
            </button>
          </div>
        </section>
      </main>

      {/* Sticky Bottom Navigation Bar overlay */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-3 bg-white/95 backdrop-blur-md shadow-[0_-4px_15px_rgba(46,125,50,0.06)] border-t border-brand-outline-variant/10">
        <button
          onClick={() => navigate('home')}
          className="flex flex-col items-center justify-center text-brand-on-surface-variant hover:text-brand-primary active:scale-95 transition-all text-xs"
        >
          <Recycle className="w-5 h-5 text-brand-outline" />
          <span className="mt-1 font-medium text-[10px] text-brand-outline">Home</span>
        </button>

        <button
          onClick={() => navigate('setor')}
          className="flex flex-col items-center justify-center text-brand-on-surface-variant hover:text-brand-primary active:scale-95 transition-all text-xs"
        >
          <Recycle className="w-5 h-5 text-brand-outline" />
          <span className="mt-1 font-medium text-[10px]">Setor</span>
        </button>

        <button
          onClick={() => navigate('shop')}
          className="flex flex-col items-center justify-center text-brand-primary font-bold active:scale-95 transition-all text-xs"
        >
          <ShoppingBag className="w-5 h-5 text-brand-primary" />
          <span className="mt-1 font-bold text-[10px] text-brand-primary">Shop</span>
          <span className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-0.5"></span>
        </button>

        <button
          onClick={() => navigate('profile')}
          className="flex flex-col items-center justify-center text-brand-on-surface-variant hover:text-brand-primary active:scale-95 transition-all text-xs"
        >
          <img
            alt="User avatar icon thumbnail"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEhkX-n-2E_OwdVd6eODcujqxAMASiZXuVS3XW7O5n0cpHZRA_vORrEOGRMoEQK3fpXjm-svjmNNJ7ndJjW-zzf5eJuSeCZcJc7tudnSkeb8rg3hRx1L-A-t0zVt2DjpMgOLG7sgkKgbzySo1j2wxCqweq6Qn0u9UsPY9Sx6kCeEnt7-T_qWi6PnV25JdmZmTsLZNplwbzzVCZ7sU8yALfIPOmANxgMrJtlZefghql39u0UCxqNn-OZaLU7HRtMeztoUjJ4QWxC8LA"
            referrerPolicy="no-referrer"
            className="w-5 h-5 rounded-full object-cover grayscale opacity-80"
          />
          <span className="mt-1 font-medium text-[10px] text-brand-outline animate-none">Profil</span>
        </button>
      </nav>
    </div>
  );
}
