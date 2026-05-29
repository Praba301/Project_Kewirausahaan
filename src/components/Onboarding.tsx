/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { ONBOARDING_SLIDES } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function Onboarding() {
  const { finishOnboarding, navigate } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);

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
    <div className="min-h-screen flex flex-col justify-between bg-surface text-on-surface px-6 py-8 relative overflow-hidden select-none max-w-md mx-auto w-full">
      {/* Top App Bar */}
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

      {/* Slide Content with motion */}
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
            {/* Image Container with Glow Background */}
            <div className="relative w-full aspect-square max-w-[280px] mb-8 flex items-center justify-center">
              <div className="absolute inset-0 bg-brand-secondary-container/30 rounded-full blur-3xl opacity-40 animate-pulse"></div>
              <img
                src={slide.image}
                alt={slide.title}
                referrerPolicy="no-referrer"
                className="relative z-10 w-4/5 h-auto rounded-2xl object-contain shadow-sm"
              />
            </div>

            {/* Badge Indicator */}
            <span className="bg-brand-secondary-container text-brand-on-secondary-container text-xs font-semibold px-3 py-1 rounded-full mb-3 select-none">
              {slide.badge}
            </span>

            {/* Headline */}
            <h1 className="text-2xl font-bold text-brand-primary mb-3 leading-snug">
              {slide.title}
            </h1>

            {/* Description */}
            <p className="text-sm text-brand-on-surface-variant max-w-xs leading-relaxed px-2">
              {slide.desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Controls */}
      <div className="flex flex-col items-center w-full gap-6">
        {/* Carousel Dots */}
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

        {/* Action Button Container */}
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
    </div>
  );
}
