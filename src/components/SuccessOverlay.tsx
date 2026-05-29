/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../AppContext';
import { CheckCircle, Award } from 'lucide-react';
import { PRODUCTS } from '../data';

export default function SuccessOverlay() {
  const { navigate, cart, setCart, selectedProduct } = useApp();

  const product = selectedProduct || PRODUCTS.find(p => p.id === 'upcycled-canvas-tote') || PRODUCTS[4];
  const impactScore = product.ecoImpact;

  const handleFinish = () => {
    // Reset active cart selections
    setCart(null);
    navigate('home');
  };

  return (
    <div className="min-h-screen bg-brand-surface flex flex-col items-center justify-center px-6 text-center select-none max-w-md mx-auto w-full animate-fade-in">
      <div className="animate-success-pop flex flex-col items-center max-w-xs">
        {/* Large green bouncy success circle */}
        <div className="w-24 h-24 bg-brand-primary rounded-full flex items-center justify-center mb-6 shadow-xl shadow-brand-primary/20">
          <CheckCircle className="w-12 h-12 text-white" />
        </div>

        <h2 className="text-2xl font-black text-brand-on-surface mb-2 leading-tight">
          Pemesanan Berhasil!
        </h2>
        
        <p className="text-sm text-brand-on-surface-variant mb-8 px-2 leading-relaxed">
          Terima kasih telah berkontribusi pada lingkungan Yogyakarta. Pesananmu sedang disiapkan oleh mitra pengrajin lokal kami.
        </p>

        {/* Eco points impact reward badge */}
        <div className="w-full p-4.5 bg-brand-secondary-container/10 border border-brand-secondary-container/30 rounded-2xl mb-8">
          <div className="text-2xs font-extrabold text-brand-secondary uppercase tracking-widest flex items-center justify-center gap-1.5 leading-none mb-1">
            <Award className="w-4 h-4 text-brand-primary" /> Impact Earned
          </div>
          <div className="text-xl text-brand-primary font-black leading-tight mt-1.5">
            +{impactScore} EcoPoints
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={handleFinish}
          className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white py-4 rounded-full font-bold text-sm shadow-md active:scale-95 transition-all outline-none"
        >
          Kembali ke Beranda
        </button>
      </div>
    </div>
  );
}
