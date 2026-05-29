/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { ArrowLeft, Key, Info, Mail, CheckCircle } from 'lucide-react';

export default function ForgotPassword() {
  const { navigate } = useApp();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-surface text-on-surface px-5 pb-12 max-w-md mx-auto w-full">
      {/* Top Header */}
      <header className="flex items-center h-16 sticky top-0 bg-surface z-10 w-full">
        <button
          onClick={() => navigate('login')}
          className="w-10 h-10 -ml-2 flex items-center justify-center hover:bg-brand-surface-container rounded-full active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-brand-primary" />
        </button>
        <span className="text-xl font-bold text-brand-primary ml-2">EcoWaste</span>
      </header>

      {/* Forgot Password Body */}
      <div className="flex-1 flex flex-col justify-center mt-4">
        {!submitted ? (
          <div>
            <div className="w-16 h-16 bg-brand-tertiary-container/20 text-brand-tertiary rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <Key className="w-8 h-8 text-brand-primary" />
            </div>

            <h2 className="text-2xl font-bold text-brand-on-surface mb-2">
              Lupa Password
            </h2>
            <p className="text-sm text-brand-on-surface-variant leading-relaxed mb-6">
              Jangan khawatir! Masukkan email Anda dan kami akan mengirimkan instruksi untuk mengatur ulang password.
            </p>

            {/* Tip info widget */}
            <div className="bg-brand-secondary-container/20 border border-brand-secondary-container/30 rounded-2xl p-4 mb-6 flex gap-3">
              <Info className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
              <p className="text-xs text-brand-on-secondary-container font-medium leading-relaxed">
                Pastikan email yang Anda masukkan aktif dan terdaftar di sistem kami.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-brand-on-surface-variant ml-2">
                  Email Terdaftar
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    required
                    className="w-full h-14 pl-12 pr-4 bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium focus:outline-none transition-all"
                  />
                  <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-brand-on-surface-variant" />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-14 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-full font-bold text-base shadow-lg shadow-brand-primary/20 active:scale-[0.98] transition-all disabled:opacity-50 mt-6 flex items-center justify-center"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  'Kirim Link Reset'
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center animate-success-pop">
            <div className="w-20 h-20 bg-brand-primary-container text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            
            <h3 className="text-2xl font-bold text-brand-on-surface mb-2">Instruksi Terkirim!</h3>
            <p className="text-sm text-brand-on-surface-variant max-w-xs mx-auto leading-relaxed mb-6">
              Kami telah mengirimkan link instruksi pengaturan ulang password ke alamat email: <strong className="text-brand-primary">{email}</strong>
            </p>
          </div>
        )}

        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('login')}
            className="flex items-center justify-center gap-2 text-brand-on-surface-variant hover:text-brand-primary font-bold text-xs transition-colors w-full py-2 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke halaman Masuk
          </button>
        </div>
      </div>
    </div>
  );
}
