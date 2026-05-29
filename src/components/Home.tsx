/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../AppContext';
import { PRODUCTS } from '../data';
import { Bell, Recycle, Wallet, ShoppingBag, Coins, ChevronRight, CornerDownRight, Landmark } from 'lucide-react';

export default function Home() {
  const { user, navigate, selectProduct, transactions } = useApp();

  // Grab top 3 transactions to prevent long listings
  const recentTransactions = transactions.slice(0, 2);

  // Take some recommended products for slider
  const popularProducts = PRODUCTS.filter(p => !p.isSale).slice(0, 3);

  return (
    <div className="min-h-screen bg-brand-surface text-brand-on-surface max-w-md mx-auto w-full pb-32">
      {/* Top Header Appbar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-5 h-16 flex justify-between items-center border-b border-brand-outline-variant/20 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-secondary-container bg-brand-secondary-container/20 shadow-sm">
            <img
              alt="User Portrait"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEhkX-n-2E_OwdVd6eODcujqxAMASiZXuVS3XW7O5n0cpHZRA_vORrEOGRMoEQK3fpXjm-svjmNNJ7ndJjW-zzf5eJuSeCZcJc7tudnSkeb8rg3hRx1L-A-t0zVt2DjpMgOLG7sgkKgbzySo1j2wxCqweq6Qn0u9UsPY9Sx6kCeEnt7-T_qWi6PnV25JdmZmTsLZNplwbzzVCZ7sU8yALfIPOmANxgMrJtlZefghql39u0UCxqNn-OZaLU7HRtMeztoUjJ4QWxC8LA"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover select-none"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-2xs font-extrabold text-brand-on-surface-variant uppercase tracking-wider">Halo,</span>
            <span className="text-sm font-bold text-brand-primary leading-tight">{user.name}!</span>
          </div>
        </div>

        <button
          onClick={() => navigate('notifications')}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-brand-surface-container transition-all active:scale-95 duration-100 relative"
        >
          <Bell className="w-5 h-5 text-brand-on-surface-variant" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
      </header>

      <main className="px-5 mt-4 flex flex-col gap-6">
        
        {/* EcoPoints Balance Card with Gradient and Watermark */}
        <section
          onClick={() => navigate('setor-history')}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-primary to-brand-primary-container p-6 text-white shadow-lg active:scale-[0.98] transition-transform duration-200 cursor-pointer group"
        >
          <div className="relative z-10 flex flex-col justify-between h-28">
            <div>
              <span className="text-xs font-medium opacity-90 tracking-wide block mb-1">
                EcoPoints Kamu
              </span>
              <div className="flex items-center gap-2">
                <span className="text-3xl font-black tracking-tight">{user.points.toLocaleString('id-ID')} poin</span>
                <span className="bg-white/20 p-1 rounded-full backdrop-blur-sm">
                  <Recycle className="w-4 h-4 text-brand-on-primary-container animate-spin-slow" />
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-white/25 w-fit px-4 py-1.5 rounded-full backdrop-blur-md hover:bg-white/30 transition-all shadow-sm">
              <span className="text-xs font-bold font-sans">Tukar Reward</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>

          {/* Large Recycle Watermark */}
          <div className="absolute -right-6 -bottom-6 opacity-10 transform scale-125 rotate-12 transition-transform duration-700 group-hover:rotate-45">
            <Recycle className="w-40 h-40 text-white" />
          </div>
        </section>

        {/* Bento Grid layout */}
        <section className="grid grid-cols-2 gap-4">
          {/* Left card: Setor Sampah */}
          <div
            onClick={() => navigate('setor')}
            className="bg-brand-secondary-container hover:bg-brand-secondary-container/90 p-5 rounded-2xl flex flex-col justify-between min-h-36 active:scale-95 transition-all duration-200 cursor-pointer shadow-sm group"
          >
            <div className="w-10 h-10 bg-brand-primary-container text-white rounded-full flex items-center justify-center shadow-md">
              <Recycle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-brand-on-secondary-container text-base leading-tight">
                Setor Sampah
              </h3>
              <p className="text-[10px] text-brand-on-secondary-container/80 mt-1">Sumbang & kumpulkan poin</p>
            </div>
          </div>

          {/* Right card container (split rows) */}
          <div className="grid grid-rows-2 gap-3">
            {/* EcoPoints summary navigation */}
            <div
              onClick={() => navigate('setor-history')}
              className="bg-brand-outline-variant/20 hover:bg-brand-outline-variant/30 p-4 rounded-xl flex items-center gap-3 active:scale-95 transition-all duration-200 cursor-pointer shadow-sm"
            >
              <div className="w-8 h-8 bg-brand-tertiary-container/30 text-brand-tertiary rounded-full flex items-center justify-center flex-shrink-0">
                <Wallet className="w-4 h-4 text-brand-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-brand-tertiary">EcoPoints</span>
                <span className="text-[10px] text-brand-on-surface-variant font-medium">Buku & Progress</span>
              </div>
            </div>

            {/* EcoShop catalog navigation */}
            <div
              onClick={() => navigate('shop')}
              className="bg-brand-secondary-container/50 hover:bg-brand-secondary-container/60 p-4 rounded-xl flex items-center gap-3 active:scale-95 transition-all duration-200 cursor-pointer shadow-sm"
            >
              <div className="w-8 h-8 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center flex-shrink-0">
                <ShoppingBag className="w-4 h-4 text-brand-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-brand-primary">EcoShop</span>
                <span className="text-[10px] text-brand-on-surface-variant font-medium">Tukar Produk Daur</span>
              </div>
            </div>
          </div>
        </section>

        {/* Aktivitas Terakhir */}
        <section className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-bold text-brand-on-surface">
              Aktivitas Terakhir
            </h2>
            <button
              onClick={() => navigate('setor-history')}
              className="text-xs font-bold text-brand-primary hover:underline hover:text-brand-primary-container"
            >
              Lihat Semua
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {recentTransactions.map(item => {
              const isEarn = item.pointsChange >= 0;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-[0_4px_15px_rgba(46,125,50,0.06)] border border-brand-surface-container-high transition-transform duration-100 hover:scale-[1.01]"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isEarn ? 'bg-brand-secondary-container/60 text-brand-primary' : 'bg-red-50 text-red-500'
                    }`}>
                      <Recycle className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-sm text-brand-on-surface">{item.title}</span>
                      <span className="text-brand-on-surface-variant text-2xs">{item.date}</span>
                    </div>
                  </div>
                  <span className={`text-sm font-bold ${isEarn ? 'text-brand-primary' : 'text-red-500'}`}>
                    {isEarn ? `+${item.pointsChange}` : `${item.pointsChange}`} EP
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recommended Products Slider */}
        <section className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-bold text-brand-on-surface">
              Produk Terpopuler
            </h2>
            <button
              onClick={() => navigate('shop')}
              className="text-xs font-bold text-brand-primary hover:underline"
            >
              Masuk EcoShop
            </button>
          </div>

          {/* Swipe Container */}
          <div className="flex overflow-x-auto gap-4 pb-4 hide-scrollbar -mx-5 px-5">
            {popularProducts.map(product => {
              return (
                <div
                  key={product.id}
                  onClick={() => selectProduct(product)}
                  className="min-w-[150px] max-w-[150px] flex flex-col bg-white rounded-2xl p-3 border border-brand-surface-container-high shadow-sm hover:shadow-md transition-shadow cursor-pointer select-none"
                >
                  <div className="h-28 rounded-xl overflow-hidden bg-brand-surface-container-low mb-2 relative">
                    <img
                      alt={product.name}
                      src={product.image}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <span className="font-extrabold text-brand-on-surface text-xs truncate leading-snug">
                    {product.name}
                  </span>
                  <span className="text-brand-primary font-bold text-xs mt-1">
                    {product.pointsPrice} Poin
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Styled Fixed bottom navigation panel overlay */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-3 bg-white/95 backdrop-blur-md shadow-[0_-4px_15px_rgba(46,125,50,0.06)] border-t border-brand-outline-variant/10">
        <button
          onClick={() => navigate('home')}
          className="flex flex-col items-center justify-center text-brand-primary font-bold active:scale-95 transition-all text-xs"
        >
          <Recycle className="w-5 h-5 text-brand-primary" />
          <span className="mt-1 font-bold text-[10px]">Home</span>
          <span className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-0.5"></span>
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
          className="flex flex-col items-center justify-center text-brand-on-surface-variant hover:text-brand-primary active:scale-95 transition-all text-xs"
        >
          <ShoppingBag className="w-5 h-5 text-brand-outline" />
          <span className="mt-1 font-medium text-[10px]">Shop</span>
        </button>

        <button
          onClick={() => navigate('profile')}
          className="flex flex-col items-center justify-center text-brand-on-surface-variant hover:text-brand-primary active:scale-95 transition-all text-xs"
        >
          <img
            alt="User avatar thumbnail"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEhkX-n-2E_OwdVd6eODcujqxAMASiZXuVS3XW7O5n0cpHZRA_vORrEOGRMoEQK3fpXjm-svjmNNJ7ndJjW-zzf5eJuSeCZcJc7tudnSkeb8rg3hRx1L-A-t0zVt2DjpMgOLG7sgkKgbzySo1j2wxCqweq6Qn0u9UsPY9Sx6kCeEnt7-T_qWi6PnV25JdmZmTsLZNplwbzzVCZ7sU8yALfIPOmANxgMrJtlZefghql39u0UCxqNn-OZaLU7HRtMeztoUjJ4QWxC8LA"
            referrerPolicy="no-referrer"
            className="w-5 h-5 rounded-full object-cover grayscale opacity-80"
          />
          <span className="mt-1 font-medium text-[10px] text-brand-outline">Profil</span>
        </button>
      </nav>
    </div>
  );
}
