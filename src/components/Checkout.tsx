/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { MapPin, Coins, CreditCard, ChevronRight, ArrowLeft } from 'lucide-react';

export default function Checkout() {
  const { cart, navigate, confirmCheckout, user, setCart } = useApp();

  // If cart is empty, route back to shop
  if (!cart) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto w-full bg-brand-surface">
        <p className="text-sm font-semibold text-brand-on-surface-variant">Keranjang belanja kosong.</p>
        <button
          onClick={() => navigate('shop')}
          className="mt-4 px-6 py-2.5 bg-brand-primary text-white rounded-full font-bold text-xs"
        >
          Masuk EcoShop
        </button>
      </div>
    );
  }

  const { product, quantity, paymentMethod } = cart;
  const [activePayment, setActivePayment] = useState<'cash' | 'points'>(paymentMethod);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const priceCost = product.price * quantity;
  const pointsCost = product.pointsPrice * quantity;

  // Shipping details
  const ongkir = activePayment === 'points' ? 0 : 12000; // Free ongkir with points!
  const discount = 5000;
  const totalCash = Math.max(0, priceCost + ongkir - discount);

  const handleConfirmOrder = () => {
    setErrorMsg('');

    // Check balance sufficiency if points is chosen
    if (activePayment === 'points' && user.points < pointsCost) {
      setErrorMsg(`Maaf, EcoPoints Anda tidak mencukupi! Anda butuh ${pointsCost.toLocaleString('id-ID')} EP sedangkan saldo Anda hanya ${user.points.toLocaleString('id-ID')} EP.`);
      return;
    }

    setLoading(true);
    
    // Update the cart state so transaction logs register payment type
    setCart({
      ...cart,
      paymentMethod: activePayment
    });

    setTimeout(() => {
      setLoading(false);
      confirmCheckout();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-brand-surface text-brand-on-surface max-w-md mx-auto w-full pb-32">
      {/* App bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-5 h-16 flex justify-between items-center border-b border-brand-outline-variant/20 shadow-sm">
        <button
          onClick={() => navigate('product-detail')}
          className="w-10 h-10 -ml-2 flex items-center justify-center hover:bg-brand-surface-container rounded-full active:scale-95 transition-all text-brand-primary"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-base font-bold text-brand-primary">Checkout</h1>
        <div className="w-8" />
      </header>

      <main className="px-5 pt-4 space-y-6">
        <h2 className="text-xl font-bold">Ringkasan Pesanan</h2>

        {errorMsg && (
          <div className="text-xs font-semibold bg-red-50 text-red-600 border border-red-200 py-3px p-4.5 rounded-xl leading-relaxed">
            {errorMsg}
          </div>
        )}

        {/* Address Card details matching screenshot */}
        <div className="p-4 bg-brand-surface-container rounded-2xl space-y-3 shadow-2xs">
          <div className="flex justify-between items-center select-none">
            <span className="text-[10px] font-black text-brand-on-surface-variant uppercase tracking-wider">
              Alamat Pengiriman
            </span>
            <button
              onClick={() => navigate('edit-profile')}
              className="text-brand-primary text-xs font-extrabold hover:underline"
            >
              Ubah
            </button>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-brand-secondary flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-bold text-sm text-brand-on-surface leading-tight">
                {user.name}
              </div>
              <p className="text-2xs text-brand-on-surface-variant leading-relaxed font-semibold">
                {user.address}, Kec. {user.district}, Kel. {user.village}, {user.zipCode}
              </p>
              <p className="text-2xs text-brand-outline font-bold mt-1">WA: {user.phone}</p>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="space-y-3">
          <span className="text-[10px] font-black text-brand-on-surface-variant uppercase tracking-wider block ml-1 select-none">
            Metode Pembayaran
          </span>
          <div className="grid grid-cols-1 gap-2.5">
            {/* EcoPoints method selection radio block */}
            <label className={`flex items-center justify-between p-4.5 border rounded-2xl cursor-pointer transition-all ${
              activePayment === 'points'
                ? 'border-brand-primary bg-brand-secondary-container/10'
                : 'border-brand-outline-variant/50 bg-white hover:bg-brand-surface-container/[0.02]'
            }`}>
              <div className="flex items-center gap-3">
                <Coins className={`w-5 h-5 ${activePayment === 'points' ? 'text-brand-primary' : 'text-brand-on-surface-variant'}`} />
                <div className="flex flex-col">
                  <span className="font-bold text-xs text-brand-on-surface">EcoPoints Rewards</span>
                  <span className="text-[9px] text-brand-primary font-extrabold mt-0.5">Saldo: {user.points.toLocaleString('id-ID')} EP</span>
                </div>
              </div>
              <input
                type="radio"
                name="payment"
                checked={activePayment === 'points'}
                onChange={() => {
                  setActivePayment('points');
                  setErrorMsg('');
                }}
                className="text-brand-primary focus:ring-brand-primary h-4 w-4"
              />
            </label>

            {/* Standard cash methods option */}
            <label className={`flex items-center justify-between p-4.5 border rounded-2xl cursor-pointer transition-all ${
              activePayment === 'cash'
                ? 'border-brand-primary bg-brand-secondary-container/10'
                : 'border-brand-outline-variant/50 bg-white hover:bg-brand-surface-container/[0.02]'
            }`}>
              <div className="flex items-center gap-3">
                <CreditCard className={`w-5 h-5 ${activePayment === 'cash' ? 'text-brand-primary' : 'text-brand-on-surface-variant'}`} />
                <div className="flex flex-col">
                  <span className="font-bold text-xs text-brand-on-surface">Bank Transfer (GOPAY, QRIS, dll)</span>
                  <span className="text-[9px] text-brand-on-surface-variant font-medium mt-0.5">Instan otomatis terverifikasi</span>
                </div>
              </div>
              <input
                type="radio"
                name="payment"
                checked={activePayment === 'cash'}
                onChange={() => {
                  setActivePayment('cash');
                  setErrorMsg('');
                }}
                className="text-brand-primary focus:ring-brand-primary h-4 w-4"
              />
            </label>
          </div>
        </div>

        {/* Detailed price breakdown list matching checkout layout exactly */}
        <div className="p-4 border-t border-brand-outline-variant space-y-2 select-none">
          <div className="flex justify-between text-xs text-brand-on-surface-variant font-semibold">
            <span>Subtotal ({quantity} barang)</span>
            <span>
              {activePayment === 'points'
                ? `${pointsCost.toLocaleString('id-ID')} EP`
                : `Rp ${priceCost.toLocaleString('id-ID')}`}
            </span>
          </div>

          <div className="flex justify-between text-xs text-brand-on-surface-variant font-semibold">
            <span>Ongkos Pengiriman</span>
            <span className={ongkir === 0 ? 'text-brand-primary font-bold' : ''}>
              {ongkir === 0 ? 'GRATIS (Promo EP)' : `Rp ${ongkir.toLocaleString('id-ID')}`}
            </span>
          </div>

          {activePayment === 'cash' && (
            <div className="flex justify-between text-xs text-brand-on-surface-variant font-semibold">
              <span>Voucher EcoWaste</span>
              <span className="text-brand-primary font-bold">- Rp {discount.toLocaleString('id-ID')}</span>
            </div>
          )}

          {/* Bold visual summary row */}
          <div className="flex justify-between text-base font-black pt-3 border-t border-dashed border-brand-outline-variant mt-2 leading-none">
            <span>Total Pembayaran</span>
            <span className="text-brand-primary">
              {activePayment === 'points'
                ? `${pointsCost.toLocaleString('id-ID')} EP`
                : `Rp ${totalCash.toLocaleString('id-ID')}`}
            </span>
          </div>
        </div>

        {/* Checkout Button */}
        <button
          onClick={handleConfirmOrder}
          disabled={loading}
          className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white py-4 rounded-full font-bold text-sm shadow-lg active:scale-[0.98] transition-all block mt-6"
        >
          {loading ? (
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto block"></span>
          ) : (
            'Konfirmasi Pesanan'
          )}
        </button>
      </main>
    </div>
  );
}
