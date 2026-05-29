/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { ArrowLeft, Bell, Star, Truck, Plus, Minus, Recycle, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data';

export default function ProductDetail() {
  const { navigate, selectedProduct, purchaseProduct } = useApp();
  const [quantity, setQuantity] = useState(1);

  // Fallback to Upcycled Canvas Tote if nothing is selected
  const product = selectedProduct || PRODUCTS.find(p => p.id === 'upcycled-canvas-tote') || PRODUCTS[4];

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleIncrease = () => {
    setQuantity(prev => {
      if (prev < 99) return prev + 1;
      return prev;
    });
  };

  const handleBuy = (paymentType: 'cash' | 'points') => {
    purchaseProduct(product, quantity, paymentType);
  };

  const totalPrice = product.price * quantity;
  const totalPoints = product.pointsPrice * quantity;

  return (
    <div className="min-h-screen bg-brand-surface text-brand-on-surface max-w-md mx-auto w-full pb-32">
      {/* Top Header App bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-5 h-16 flex justify-between items-center border-b border-brand-outline-variant/20 shadow-sm">
        <button
          onClick={() => navigate('shop')}
          className="w-10 h-10 -ml-2 flex items-center justify-center hover:bg-brand-surface-container rounded-full active:scale-95 transition-all text-brand-primary"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-base font-bold text-brand-primary">EcoWaste</span>
        <button
          onClick={() => navigate('notifications')}
          className="w-10 h-10 flex items-center justify-center hover:bg-brand-surface-container rounded-full active:scale-95 transition-all duration-100 text-brand-primary"
        >
          <Bell className="w-4 h-4" />
        </button>
      </header>

      <main className="px-5 pt-4 space-y-6">
        
        {/* Product Image Hero Container */}
        <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-white shadow-[0_4px_15px_rgba(46,125,50,0.06)] border border-brand-surface-container">
          <img
            alt={product.name}
            src={product.image}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-brand-primary text-white font-bold text-xs px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
              <Recycle className="w-4 h-4" />
              Eco-Impact +{product.ecoImpact}
            </span>
          </div>
        </div>

        {/* Product descriptive text metadata */}
        <div className="space-y-2">
          <h2 className="text-xl font-bold tracking-tight text-brand-on-surface leading-snug">
            {product.name}
          </h2>
          <div className="flex flex-wrap items-center gap-2 select-none">
            {product.tags.map((tag, i) => (
              <span key={i} className="bg-brand-secondary-container text-brand-on-secondary-container text-[10px] font-extrabold px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          
          <p className="text-xs text-brand-on-surface-variant leading-relaxed pt-2">
            {product.description}
          </p>
        </div>

        {/* Pricing options with incremental counter */}
        <div className="bg-brand-surface-container-low p-4.5 rounded-2xl flex items-center justify-between shadow-sm border border-brand-outline-variant/10">
          <div>
            <div className="text-brand-primary font-bold text-lg leading-tight">
              Rp {product.price.toLocaleString('id-ID')}
            </div>
            <div className="text-brand-secondary font-bold text-xs flex items-center gap-1 mt-1 leading-none">
              <Star className="w-3.5 h-3.5 text-yellow-500 fill-current" />
              or {product.pointsPrice.toLocaleString('id-ID')} EcoPoints
            </div>
          </div>

          {/* +/- incremental selection controls */}
          <div className="flex items-center gap-3 bg-white px-2 py-1 border border-brand-outline-variant/40 rounded-full shadow-inner select-none">
            <button
              onClick={handleDecrease}
              className="w-8 h-8 flex items-center justify-center text-brand-primary hover:bg-brand-surface-container rounded-full active:scale-90 transition-all font-bold"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-extrabold text-sm w-4 text-center text-brand-on-surface">
              {quantity}
            </span>
            <button
              onClick={handleIncrease}
              className="w-8 h-8 flex items-center justify-center text-brand-primary hover:bg-brand-surface-container rounded-full active:scale-95 transition-all font-bold"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Local delivery info */}
        <div className="p-4 bg-white border border-brand-outline-variant/20 rounded-xl flex items-start gap-3 shadow-2xs">
          <Truck className="w-5 h-5 text-brand-secondary mt-0.5" />
          <div>
            <h4 className="text-xs font-bold leading-tight">Informasi Pengiriman</h4>
            <p className="text-[10px] text-brand-on-surface-variant leading-relaxed mt-1 font-medium">
              Estimasi tiba 2-3 hari kerja. Dikirim dari Kotagede, Yogyakarta. Bebas biaya kirim untuk penukaran poin!
            </p>
          </div>
        </div>

        {/* CTA Buy triggers */}
        <div className="grid grid-cols-1 gap-3 pt-2">
          <button
            onClick={() => handleBuy('cash')}
            className="w-full bg-brand-primary hover:bg-brand-primary-container text-white py-4 rounded-full font-bold text-sm shadow-md hover:shadow-lg active:scale-95 transition-all outline-none"
          >
            Beli dengan Uang (Total: Rp {totalPrice.toLocaleString('id-ID')})
          </button>
          <button
            onClick={() => handleBuy('points')}
            className="w-full border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/5 py-3.5 rounded-full font-bold text-sm active:scale-95 transition-all bg-transparent outline-none"
          >
            Beli dengan EcoPoints ({totalPoints.toLocaleString('id-ID')} EP)
          </button>
        </div>
      </main>

      {/* Sticky Bottom Navigation Bar overlay */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-3 bg-white/95 backdrop-blur-md shadow-[0_-4px_15px_rgba(46,125,50,0.06)] border-t border-brand-outline-variant/10">
        <button
          onClick={() => navigate('home')}
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low transition-all duration-300 text-xs"
        >
          <Recycle className="w-5 h-5 text-brand-outline" />
          <span className="mt-1 font-medium text-[10px] text-brand-outline">Home</span>
        </button>

        <button
          onClick={() => navigate('setor')}
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low transition-all duration-300 text-xs"
        >
          <Recycle className="w-5 h-5 text-brand-outline" />
          <span className="mt-1 font-medium text-[10px]">Setor</span>
        </button>

        <button
          onClick={() => navigate('shop')}
          className="flex flex-col items-center justify-center text-brand-primary font-bold active:scale-95 transition-all text-xs animate-none"
        >
          <ShoppingBag className="w-5 h-5 text-brand-primary" />
          <span className="mt-1 font-bold text-[10px] text-brand-primary">Shop</span>
          <span className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-0.5"></span>
        </button>

        <button
          onClick={() => navigate('profile')}
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low transition-all duration-300 text-xs"
        >
          <img
            alt="User portrait thumbnail icon"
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
