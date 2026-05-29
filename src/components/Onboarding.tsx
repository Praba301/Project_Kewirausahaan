/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../AppContext';
import { ONBOARDING_SLIDES } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import logoImg from '../../assets/logo-ecowaste.png';

type Phase = 'splash' | 'logo' | 'onboarding';

export default function Onboarding() {
  const { finishOnboarding, navigate } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [phase, setPhase] = useState<Phase>('splash');
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('logo'), 1200);
    const t2 = setTimeout(() => setPhase('onboarding'), 2700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const handleNext = () => {
    if (currentSlide < ONBOARDING_SLIDES.length - 1) {
      setCurrentSlide(prev => prev + 1);
    } else {
      finishOnboarding();
    }
  };

  const handleSkip = () => {
    setCurrentSlide(ONBOARDING_SLIDES.length - 1);
  };

  const slide = ONBOARDING_SLIDES[currentSlide];

  return (
    <div className="min-h-screen max-w-md mx-auto w-full relative overflow-hidden select-none">
      <AnimatePresence mode="wait">

        {/* PHASE 1: Splash hijau */}
        {phase === 'splash' && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="min-h-screen bg-brand-primary flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex flex-col items-center gap-2"
            >
              <svg viewBox="0 0 80 80" className="w-20 h-20 text-white" fill="currentColor">
                <path d="M40 8C22.3 8 8 22.3 8 40s14.3 32 32 32 32-14.3 32-32S57.7 8 40 8zm0 56C26.7 64 16 53.3 16 40S26.7 16 40 16s24 10.7 24 24-10.7 24-24 24zm-4-36v8h-8l12 12 12-12h-8v-8H36z"/>
              </svg>
              <span className="text-white font-extrabold text-2xl tracking-widest mt-2">ECOWASTE</span>
              <span className="text-white/70 text-xs font-semibold tracking-widest">FROM WASTE TO WORTH</span>
            </motion.div>
          </motion.div>
        )}

        {/* PHASE 2: Logo screen putih */}
        {phase === 'logo' && (
          <motion.div
            key="logo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="min-h-screen bg-white flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: 'easeOut', delay: 0.1 }}
              className="flex flex-col items-center gap-3"
            >
              {logoError ? (
                // Fallback kalau logo gagal load
                <div className="flex flex-col items-center">
                  <span className="text-brand-primary font-extrabold text-3xl tracking-widest">ECOWASTE</span>
                  <span className="text-brand-on-surface-variant text-xs font-semibold tracking-widest mt-1">FROM WASTE TO WORTH</span>
                </div>
              ) : (
                <img
                  src={logoImg}
                  alt="EcoWaste Logo"
                  className="w-52 h-auto"
                  onError={() => setLogoError(true)}
                />
              )}
            </motion.div>
          </motion.div>
        )}

        {/* PHASE 3: Onboarding slides */}
        {phase === 'onboarding' && (
          <motion.div
            key="onboarding"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="min-h-screen flex flex-col justify-between bg-surface text-on-surface px-6 py-8 relative overflow-hidden"
          >
            <header className="flex justify-between items-center h-16 w-full z-10">
              <span className="text-brand-primary font-bold text-xl tracking-tight">EcoWaste</span>
              {currentSlide < ONBOARDING_SLIDES.length - 1 && (
                <button
                  onClick={handleSkip}
                  className="text-brand-on-surface-variant font-semibold text-sm hover:bg-black/5 active:scale-95 px-4 py-2 rounded-full transition-all"
                >
                  Lewati
                </button>
              )}
            </header>

            <div className="flex-1 flex flex-col items-center justify-center text-center my-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="flex flex-col items-center w-full"
                >
                  <div className="relative w-full aspect-square max-w-[280px] mb-8 flex items-center justify-center">
                    <div className="absolute inset-0 bg-brand-secondary-container/30 rounded-full blur-3xl opacity-40 animate-pulse"></div>
                    <img
                      src={slide.image}
                      alt={slide.title}
                      referrerPolicy="no-referrer"
                      className="relative z-10 w-4/5 h-auto rounded-2xl object-contain shadow-sm"
                    />
                  </div>

                  <span className="bg-brand-secondary-container text-brand-on-secondary-container text-xs font-semibold px-3 py-1 rounded-full mb-3 select-none">
                    {slide.badge}
                  </span>

                  <h1 className="text-2xl font-bold text-brand-primary mb-3 leading-snug">
                    {slide.title}
                  </h1>

                  <p className="text-sm text-brand-on-surface-variant max-w-xs leading-relaxed px-2">
                    {slide.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-col items-center w-full gap-6">
              <div className="flex justify-center gap-2">
                {ONBOARDING_SLIDES.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide ? 'w-6 bg-brand-primary' : 'w-2 bg-brand-outline-variant'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              <div className="w-full max-w-xs">
                {currentSlide < ONBOARDING_SLIDES.length - 1 ? (
                  <button
                    onClick={handleNext}
                    className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white py-4 rounded-full font-bold text-base shadow-lg shadow-brand-primary/20 active:scale-[0.98] transition-all"
                  >
                    Lanjut
                  </button>
                ) : (
                  <div className="flex flex-col gap-3 w-full">
                    <button
                      onClick={() => navigate('register')}
                      className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white py-4 rounded-full font-bold text-base shadow-lg shadow-brand-primary/20 active:scale-[0.98] transition-all"
                    >
                      Daftar Sekarang
                    </button>
                    <button
                      onClick={() => navigate('login')}
                      className="w-full text-brand-primary font-bold text-sm py-2 text-center hover:underline active:scale-95 transition-all"
                    >
                      Sudah punya akun? <span className="font-extrabold text-brand-primary-container">Login</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}