/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { ArrowLeft, Bell, Coins, Award, Copy, CheckCircle, Share2, MoreHorizontal, Recycle, ShoppingBag, UserCheck } from 'lucide-react';

export default function EcoPoints() {
  const { navigate, user, transactions } = useApp();
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText('ECO-XP24J');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Convert points value
  const estimatedRupiahValue = (user.points / 100) * 1500;

  return (
    <div className="min-h-screen bg-brand-surface text-brand-on-surface max-w-md mx-auto w-full pb-32">
      {/* Header AppBar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-5 h-16 flex justify-between items-center border-b border-brand-outline-variant/20 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('home')}
            className="w-10 h-10 -ml-2 flex items-center justify-center hover:bg-brand-surface-container rounded-full active:scale-95 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-brand-primary" />
          </button>
          <h1 className="text-base font-bold text-brand-primary">EcoPoints</h1>
        </div>
        <button
          onClick={() => navigate('notifications')}
          className="w-10 h-10 flex items-center justify-center hover:bg-brand-surface-container rounded-full active:scale-95 transition-all duration-100"
        >
          <Bell className="w-4 h-4 text-brand-primary" />
        </button>
      </header>

      <main className="px-5 pt-4 space-y-6">
        {/* Balance Bento Card */}
        <section className="space-y-4">
          
          {/* Main Balance Card */}
          <div className="bg-brand-primary-container text-white p-6 rounded-2xl shadow-md relative overflow-hidden group">
            {/* Background design */}
            <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform duration-700 group-hover:scale-175">
              <Recycle className="w-40 h-40 text-white" />
            </div>

            <p className="text-2xs font-extrabold uppercase tracking-widest text-brand-on-primary-container leading-none mb-1">
              Total Poin Anda
            </p>
            <div className="flex items-baseline gap-2 mt-2">
              <h2 className="text-4xl font-extrabold tracking-tight leading-none">
                {user.points.toLocaleString('id-ID')}
              </h2>
              <span className="text-sm font-black text-brand-on-primary-container">EP</span>
            </div>

            {/* Estimated cash conversion alert block */}
            <div className="mt-4 flex items-center gap-2 bg-white/15 w-fit px-3 py-1.5 rounded-full backdrop-blur-sm shadow-sm">
              <Coins className="w-4 h-4" />
              <span className="text-xs font-bold text-white">
                Estimasi Nilai: Rp {estimatedRupiahValue.toLocaleString('id-ID')}
              </span>
            </div>
            <p className="mt-2 text-[10px] opacity-80 font-medium">100 poin = Rp 1.500 value</p>
          </div>

          {/* Tier Progress Card matching the screenshot specifically */}
          <div className="bg-white p-5 rounded-2xl border border-brand-surface-container shadow-[0_4px_15px_rgba(46,125,50,0.06)]">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2 text-brand-primary">
                <Award className="w-5 h-5" />
                <span className="font-bold text-sm text-brand-on-surface">Pahlawan Hijau</span>
              </div>
              <span className="text-xs font-bold text-brand-on-surface-variant bg-brand-surface-container px-2.5 py-1 rounded-full">
                Silver Tier
              </span>
            </div>

            {/* Tier Progress Bar customized color splits */}
            <div className="relative h-5 w-full bg-brand-surface-container rounded-full overflow-hidden flex">
              {/* Bronze layer segment (completed) */}
              <div className="h-full bg-brand-primary-fixed w-1/3 border-r border-white/25"></div>
              {/* Silver segment progress */}
              <div className="h-full bg-brand-primary w-1/4 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/15"></div>
              </div>
              {/* Gold/uncompleted trail */}
              <div className="h-full bg-brand-surface-container flex-grow"></div>
            </div>

            <div className="flex justify-between mt-2 text-2xs font-extrabold text-brand-on-surface-variant select-none">
              <span>500 EP</span>
              <span className="text-brand-primary">2.450 EP</span>
              <span>5.000 EP</span>
            </div>

            <p className="mt-4 text-xs text-brand-on-surface-variant leading-relaxed">
              Kumpulkan <strong className="text-brand-primary">2.550 poin lagi</strong> untuk mencapai Tier Hijau Tua!
            </p>
          </div>

          {/* Quick Action button */}
          <button
            onClick={() => navigate('shop')}
            className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white font-bold py-4 rounded-full flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all text-sm outline-none"
          >
            <ShoppingBag className="w-4 h-4" /> Gunakan Poin di EcoShop
          </button>
        </section>

        {/* Dynamic green Referral Card Segment */}
        <section>
          <div className="bg-brand-secondary-container text-brand-on-secondary-container p-5 rounded-2xl relative overflow-hidden border border-brand-primary-fixed-dim/30 shadow-sm">
            <div className="relative z-10 space-y-4">
              <div>
                <h3 className="text-base font-bold text-brand-on-secondary-container">
                  Ajak Teman, Panen Poin!
                </h3>
                <p className="text-xs text-brand-on-secondary-container/95 mt-1 leading-relaxed">
                  Dapatkan <strong className="text-brand-primary">500 EP</strong> untuk setiap teman yang bergabung menggunakan kode unik Anda.
                </p>
              </div>

              {/* Clipboard area */}
              <div className="flex items-center gap-3">
                <div className="flex-grow bg-white/60 border-2 border-dashed border-brand-primary/30 rounded-xl p-3.5 flex justify-between items-center text-brand-primary shadow-inner select-all">
                  <span className="font-mono font-bold text-base tracking-widest">
                    ECO-XP24J
                  </span>
                  <button
                    onClick={handleCopyCode}
                    className="p-2 hover:bg-brand-primary/10 rounded-full transition-all active:scale-90"
                    aria-label="Copy referral code"
                  >
                    {copied ? <CheckCircle className="w-5 h-5 text-brand-primary" /> : <Copy className="w-5 h-5 text-brand-primary" />}
                  </button>
                </div>
              </div>

              {copied && (
                <p className="text-[10px] font-extrabold text-brand-primary bg-white/70 py-1.5 px-3 rounded-full text-center select-none shadow-sm animate-success-pop">
                  Kode rujukan disalin ke clipboard!
                </p>
              )}

              {/* Share actions */}
              <div className="flex gap-3">
                <button className="flex-1 bg-white p-3 rounded-full flex items-center justify-center gap-2 text-xs font-bold text-brand-on-surface shadow-sm active:scale-95 transition-all">
                  <Share2 className="w-4 h-4 text-blue-500" /> WhatsApp
                </button>
                <button className="flex-1 bg-white p-3 rounded-full flex items-center justify-center gap-2 text-xs font-bold text-brand-on-surface shadow-sm active:scale-95 transition-all">
                  <MoreHorizontal className="w-4 h-4 text-brand-primary" /> Lainnya
                </button>
              </div>
            </div>

            {/* Tropical leaf watermark */}
            <div className="absolute -right-8 -bottom-8 opacity-15 rotate-12 select-none pointer-events-none">
              <Recycle className="w-44 h-44 text-brand-primary" />
            </div>
          </div>
        </section>

        {/* Riwayat Poin transaction log */}
        <section className="space-y-4">
          <div className="flex justify-between items-center select-none">
            <h3 className="text-base font-bold text-brand-on-surface">Riwayat Poin</h3>
            <button className="text-brand-primary hover:underline text-xs font-bold">Lihat Semua</button>
          </div>

          <div className="space-y-3">
            {transactions.map(trx => {
              const isGain = trx.pointsChange >= 0;
              return (
                <div
                  key={trx.id}
                  className="flex items-center gap-4 bg-brand-surface-container-low p-4 rounded-xl shadow-sm border border-brand-outline-variant/10"
                >
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center ${
                    isGain ? 'bg-brand-primary-container/[0.08] text-brand-primary' : 'bg-red-50 text-red-500'
                  }`}>
                    {trx.type === 'setor' ? (
                      <Recycle className="w-5 h-5 text-brand-primary" />
                    ) : trx.type === 'shop' ? (
                      <ShoppingBag className="w-5 h-5 text-brand-secondary" />
                    ) : (
                      <UserCheck className="w-5 h-5 text-brand-primary-container" />
                    )}
                  </div>

                  <div className="flex-grow">
                    <h4 className="font-bold text-sm text-brand-on-surface">{trx.title}</h4>
                    <p className="text-[10px] text-brand-on-surface-variant font-medium mt-0.5">{trx.date}</p>
                  </div>

                  <div className="text-right">
                    <span className={`font-black text-sm ${isGain ? 'text-brand-primary' : 'text-red-500'}`}>
                      {isGain ? `+${trx.pointsChange}` : trx.pointsChange} EP
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
