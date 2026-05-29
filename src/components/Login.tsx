/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { motion } from 'motion/react';
import { Bell, Eye, EyeOff, Recycle, LogIn } from 'lucide-react';

export default function Login() {
  const { login, navigate } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg('Masukkan email Anda!');
      return;
    }
    if (!password || password.length < 6) {
      setErrorMsg('Password minimal terdiri dari 6 karakter!');
      return;
    }
    const success = login(email);
    if (!success) {
      setErrorMsg('Gagal masuk. Terjadi kesalahan.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-surface text-on-surface px-5 pb-12 max-w-md mx-auto w-full">
      {/* Top Header */}
      <header className="flex justify-between items-center h-16 sticky top-0 bg-surface z-10">
        <h1 className="text-xl font-bold text-brand-primary">EcoWaste</h1>
        <button className="w-10 h-10 flex items-center justify-center hover:bg-brand-surface-container active:scale-95 rounded-full transition-all">
          <Bell className="w-5 h-5 text-brand-primary" />
        </button>
      </header>

      {/* Login Content */}
      <div className="flex-1 flex flex-col justify-center mt-4">
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-brand-on-surface mb-2">
            Masuk ke EcoWaste
          </h2>
          <p className="text-sm text-brand-on-surface-variant leading-relaxed">
            Lanjutkan aksi hijau Anda untuk Yogyakarta yang lebih asri.
          </p>
        </div>

        {/* Illustration Container */}
        <div className="relative w-full h-44 mb-6 bg-brand-secondary-container rounded-2xl overflow-hidden flex items-center justify-center group">
          <img
            alt="Recycling Focus Yogyakarta"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9FSSG88WoZ-fhG7Uk6J4Z0hzfYeYjYjeUtvW7U0WSETA9lfwRE7Xy7N_8xtRt0qrfmZcuFY89w0m3MtRR9Z3wgxWn-bSOnQgeo9W9WXnYMrTNNf3AHrX6O95AjlUOtSTy_WUQ5egwxZLQ9VhqMrr2f8D1xyL61PKAEFZ97N4WuEA6mqko1qEFdzZ6TbJndPCDlBmTyvRJ4JkMxuWtoTTHK31IEGXeZv75h0liL2UJWVUJC-NLfar8wWKjkAytPr__4C5dlyUtmb5S"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover mix-blend-overlay opacity-60 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-brand-surface-container-lowest/80 p-4 rounded-full backdrop-blur-sm shadow-md">
              <Recycle className="w-12 h-12 text-brand-primary animate-spin-slow" />
            </div>
          </div>
        </div>

        {/* Error notification */}
        {errorMsg && (
          <div className="mb-4 text-xs font-semibold bg-red-50 text-red-600 border border-red-200 py-3 px-4 rounded-xl">
            {errorMsg}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-brand-on-surface-variant ml-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={e => {
                setEmail(e.target.value);
                setErrorMsg('');
              }}
              className="w-full h-14 px-4 bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium transition-all focus:outline-none"
              placeholder="nama@email.com"
              required
            />
          </div>

          <div className="relative space-y-1">
            <label className="text-xs font-bold text-brand-on-surface-variant ml-2 block">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => {
                  setPassword(e.target.value);
                  setErrorMsg('');
                }}
                className="w-full h-14 px-4 bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium transition-all focus:outline-none pr-12"
                placeholder="密码"
              />
              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-on-surface-variant hover:text-brand-primary active:scale-90 transition-transform cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={() => navigate('forgot-password')}
              className="text-xs font-bold text-brand-primary hover:underline transition-all"
            >
              Lupa Password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full h-14 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-full font-bold text-base shadow-lg shadow-brand-primary/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <LogIn className="w-5 h-5" /> Masuk
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow h-px bg-brand-outline-variant/40"></div>
          <span className="px-4 text-xs font-bold text-brand-on-surface-variant">atau</span>
          <div className="flex-grow h-px bg-brand-outline-variant/40"></div>
        </div>

        {/* Other Login options */}
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => login('user.demo@email.com')}
            className="w-full h-14 border border-brand-outline-variant/60 rounded-full flex items-center justify-center gap-3 hover:bg-brand-surface-container active:scale-[0.98] transition-all bg-white"
          >
            {/* Google Icon implementation inside inline SVG */}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span className="text-sm font-semibold text-brand-on-surface">Masuk dengan Google</span>
          </button>

          <p className="text-center text-sm text-brand-on-surface-variant">
            Belum punya akun?{' '}
            <button
              onClick={() => navigate('register')}
              className="text-brand-primary font-bold hover:underline"
            >
              Daftar Sekarang
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
