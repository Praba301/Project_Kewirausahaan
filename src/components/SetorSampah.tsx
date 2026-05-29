/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { ArrowLeft, Bell, Camera, Image as ImageIcon, Check, MapPin, Info, Recycle, ShieldCheck, Heart } from 'lucide-react';

const WASTE_TYPES = [
  { id: 'plastik', name: 'Plastik', icon: '♻️', pts: 10 },
  { id: 'kardus', name: 'Kardus', icon: '📦', pts: 8 },
  { id: 'logam', name: 'Logam', icon: '🥫', pts: 15 },
  { id: 'kaca', name: 'Kaca', icon: '🍼', pts: 5 }
];

export default function SetorSampah() {
  const { addDeposit, navigate, user } = { ...useApp() };

  // Form Wizard state
  const [step, setStep] = useState(1);
  const [photoSelected, setPhotoSelected] = useState(false);
  const [selectedType, setSelectedType] = useState(WASTE_TYPES[0]);
  const [weight, setWeight] = useState(1.5);
  const [method, setMethod] = useState<'pickup' | 'dropoff'>('pickup');
  
  // Schedule state
  const [selectedDay, setSelectedDay] = useState('Selasa');
  const [selectedTime, setSelectedTime] = useState('10:00 - 12:00');
  const [submitting, setSubmitting] = useState(false);

  const calculatePoints = () => {
    return Math.floor(weight * selectedType.pts);
  };

  const handleNext = () => {
    if (step === 1 && !photoSelected) {
      // Auto selecting camera to let the user proceed cleanly if they haven't uploaded
      setPhotoSelected(true);
      return;
    }
    if (step < 4) {
      setStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    } else {
      navigate('home');
    }
  };

  const handleConfirm = () => {
    setSubmitting(true);
    // Simulate API Submission
    setTimeout(() => {
      setSubmitting(false);
      addDeposit({
        type: selectedType.name,
        weight,
        pointsEarned: calculatePoints(),
        method,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgYCKcyIQ9oOqw3Y2_b43svsq9FakwtMNJjnTKlRSaQCbaBS4lA0klZArfb_1yb6tpvE1eZgtjD_bvFZGFzA8HTtyg03ZbmDT27062THAJ99-mkjQN2eBIrXQ0KEohtAcbDpoI8ZsdhDUMrRQr9_0LfuFD_wrggzABQij2FbCG4tS_mlCjGi-oBn0ajyFOxF1maxH7fkZEOQ9CYF6ccqXh58aNNJTzgJrnWw7ee7nAsC8IXaIUa7F0H6ivCRCc5cSxJJkc-Ji0Bg5w',
        address: user.address
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-brand-surface text-brand-on-surface max-w-md mx-auto w-full pb-32">
      {/* App Bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-5 h-16 flex justify-between items-center border-b border-brand-outline-variant/20 shadow-sm">
        <button
          onClick={handleBack}
          className="w-10 h-10 -ml-2 flex items-center justify-center hover:bg-brand-surface-container rounded-full active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-brand-primary" />
        </button>
        <span className="text-base font-bold text-brand-primary">Setor Sampah</span>
        <button
          onClick={() => navigate('notifications')}
          className="w-10 h-10 flex items-center justify-center hover:bg-brand-surface-container rounded-full active:scale-95 transition-all duration-100"
        >
          <Bell className="w-4 h-4 text-brand-primary" />
        </button>
      </header>

      <main className="px-5 pt-4">
        {/* Horizontal Wizard Flow Bar */}
        <div className="flex items-center justify-between mb-8 relative px-4">
          <div className="absolute top-1/2 left-0 w-full h-[3px] bg-brand-surface-container -translate-y-1/2 -z-10 rounded-full" />
          <div
            className="absolute top-1/2 left-0 h-[3px] bg-brand-primary -translate-y-1/2 -z-10 rounded-full transition-all duration-500"
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          />

          {/* Steps item list */}
          {[
            { tag: 1, text: 'Foto' },
            { tag: 2, text: 'Detail' },
            { tag: 3, text: 'Jadwal' },
            { tag: 4, text: 'Review' }
          ].map((item, idx) => {
            const isActive = step >= item.tag;
            const isCurrent = step === item.tag;
            return (
              <div key={idx} className="flex flex-col items-center gap-1 z-10 select-none">
                <button
                  onClick={() => {
                    if (photoSelected || item.tag === 1) {
                      setStep(item.tag);
                    }
                  }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 ${
                    isCurrent
                      ? 'bg-brand-primary text-white shadow-md'
                      : isActive
                      ? 'bg-brand-primary text-white'
                      : 'bg-brand-surface-container text-brand-on-surface-variant'
                  }`}
                >
                  {isActive && step > item.tag ? <Check className="w-4 h-4" /> : item.tag}
                </button>
                <span className={`text-[10px] font-semibold ${isActive ? 'text-brand-primary' : 'text-brand-on-surface-variant'}`}>
                  {item.text}
                </span>
              </div>
            );
          })}
        </div>

        {/* Wizard Sheets Form render */}
        <section className="min-h-[340px]">
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl font-bold mb-1">Ambil Foto Sampah</h2>
                <p className="text-xs text-brand-on-surface-variant">
                  Pastikan sampah terlihat jelas untuk mempermudah verifikasi jenis sampah.
                </p>
              </div>

              {/* Dashed photo preview box */}
              <div
                onClick={() => setPhotoSelected(true)}
                className="w-full aspect-square rounded-2xl border-2 border-dashed border-brand-outline-variant bg-brand-surface-container-lowest flex flex-col items-center justify-center gap-4 overflow-hidden relative group cursor-pointer shadow-inner"
              >
                {photoSelected ? (
                  <img
                    alt="Dry Waste Sorting"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgYCKcyIQ9oOqw3Y2_b43svsq9FakwtMNJjnTKlRSaQCbaBS4lA0klZArfb_1yb6tpvE1eZgtjD_bvFZGFzA8HTtyg03ZbmDT27062THAJ99-mkjQN2eBIrXQ0KEohtAcbDpoI8ZsdhDUMrRQr9_0LfuFD_wrggzABQij2FbCG4tS_mlCjGi-oBn0ajyFOxF1maxH7fkZEOQ9CYF6ccqXh58aNNJTzgJrnWw7ee7nAsC8IXaIUa7F0H6ivCRCc5cSxJJkc-Ji0Bg5w"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center p-6 text-center select-none">
                    <Camera className="w-12 h-12 text-brand-outline-variant mb-2 group-hover:scale-110 transition-transform" />
                    <p className="text-xs font-semibold text-brand-on-surface-variant">
                      Belum ada foto terpilih
                    </p>
                    <p className="text-[10px] text-brand-outline-variant mt-1 font-medium">Klik untuk memilih simulasi gambar</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setPhotoSelected(true)}
                  className="flex items-center justify-center gap-2 bg-brand-secondary-container text-brand-on-secondary-container py-4 rounded-full font-bold text-sm active:scale-95 transition-all outline-none"
                >
                  <Camera className="w-4 h-4" /> Kamera
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoSelected(true)}
                  className="flex items-center justify-center gap-2 bg-brand-secondary-container text-brand-on-secondary-container py-4 rounded-full font-bold text-sm active:scale-95 transition-all"
                >
                  <ImageIcon className="w-4 h-4" /> Galeri
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl font-bold mb-1">Detail Sampah</h2>
                <p className="text-xs text-brand-on-surface-variant">Pilih opsi kategori dan masukkan estimasi berat muatan sampah.</p>
              </div>

              {/* Pilih Jenis Sampah */}
              <div>
                <label className="text-xs font-bold text-brand-on-surface-variant block mb-3">
                  Pilih Kategori Sampah
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {WASTE_TYPES.map(type => {
                    const isSelected = selectedType.id === type.id;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setSelectedType(type)}
                        className={`border rounded-xl p-4 flex flex-col items-center gap-2 transition-all active:scale-95 cursor-pointer text-center ${
                          isSelected
                            ? 'bg-brand-primary-container/[0.08] border-brand-primary shadow-sm text-brand-primary font-bold'
                            : 'border-brand-outline-variant bg-white text-brand-on-surface'
                        }`}
                      >
                        <span className="text-2xl select-none">{type.icon}</span>
                        <span className="text-xs font-semibold leading-tight">{type.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Slider Estimasi */}
              <div className="bg-white border border-brand-outline-variant/30 p-5 rounded-2xl shadow-sm">
                <div className="flex justify-between items-center mb-3 select-none">
                  <label className="text-xs font-bold text-brand-on-surface-variant">Estimasi Berat</label>
                  <span className="text-brand-primary font-extrabold text-sm">{weight} kg</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="50"
                  step="0.5"
                  value={weight}
                  onChange={e => setWeight(parseFloat(e.target.value))}
                  className="w-full h-2 bg-brand-surface-container-high rounded-full appearance-none cursor-pointer accent-brand-primary"
                />
                <div className="flex justify-between text-[10px] text-brand-outline-variant mt-2 font-semibold">
                  <span>0.5 kg</span>
                  <span>50 kg</span>
                </div>
              </div>

              {/* EcoPoints Potentials Preview alert */}
              <div className="bg-brand-secondary-container/30 border border-brand-secondary-container/40 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary">
                    <Recycle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xs font-semibold text-brand-on-secondary-container/80 uppercase">Potensi EcoPoints</p>
                    <p className="text-lg font-black text-brand-primary">{calculatePoints()} Points</p>
                  </div>
                </div>
                <span className="text-2xs text-brand-on-secondary-container font-extrabold bg-white/50 px-3 py-1 rounded-full border border-brand-secondary-container/20">
                  {selectedType.pts} pts / kg
                </span>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-xl font-bold mb-1">Metode Setor</h2>
                <p className="text-xs text-brand-on-surface-variant">Pilih penjemputan oleh kurir atau setor mandiri ke drop point.</p>
              </div>

              {/* Pickup vs Dropoff toggle navigation bar */}
              <div className="flex bg-brand-surface-container-low p-1.5 rounded-full select-none">
                <button
                  type="button"
                  onClick={() => setMethod('pickup')}
                  className={`flex-1 py-3.5 rounded-full text-xs font-bold transition-all ${
                    method === 'pickup' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-on-surface-variant'
                  }`}
                >
                  Pickup (Jemput)
                </button>
                <button
                  type="button"
                  onClick={() => setMethod('dropoff')}
                  className={`flex-1 py-3.5 rounded-full text-xs font-bold transition-all ${
                    method === 'dropoff' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-on-surface-variant'
                  }`}
                >
                  Drop-off (Mandiri)
                </button>
              </div>

              {method === 'pickup' ? (
                <div className="space-y-4">
                  {/* Day Picker */}
                  <div>
                    <label className="text-xs font-bold text-brand-on-surface-variant block mb-2 ml-1">Pilih Hari Penjemputan</label>
                    <div className="flex gap-3">
                      {['Selasa', 'Jumat'].map(day => (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setSelectedDay(day)}
                          className={`flex-grow py-3 rounded-xl text-xs font-bold transition-all border ${
                            selectedDay === day
                              ? 'bg-brand-primary text-white border-brand-primary shadow-sm'
                              : 'bg-white text-brand-on-surface border-brand-outline-variant'
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Timepicker */}
                  <div>
                    <label className="text-xs font-bold text-brand-on-surface-variant block mb-2 ml-1">Pilih Jam</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['08:00 - 10:00', '10:00 - 12:00', '13:00 - 15:00', '15:00 - 17:00'].map(time => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`py-3 rounded-xl text-2xs font-bold transition-all border ${
                            selectedTime === time
                              ? 'bg-brand-primary text-white border-brand-primary shadow-sm'
                              : 'bg-white text-brand-on-surface border-brand-outline-variant'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Address Summary */}
                  <div className="p-4 bg-white rounded-2xl border border-brand-outline-variant/30 shadow-sm flex gap-3">
                    <MapPin className="w-5 h-5 text-brand-primary flex-shrink-0 mt-1" />
                    <div>
                      <span className="text-xs font-bold block mb-1">Alamat Penjemputan Anda</span>
                      <p className="text-2xs text-brand-on-surface-variant leading-relaxed">
                        {user.address}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 animate-fade-in">
                  <label className="text-xs font-bold text-brand-on-surface-variant block ml-1">Pilih Drop Point Terdekat</label>
                  
                  {/* Drop points options lists */}
                  <div className="bg-white rounded-2xl p-4 border border-brand-outline-variant/30 shadow-sm flex gap-3 items-center hover:bg-brand-primary-container/[0.02] cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                      <Recycle className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs font-bold text-brand-on-surface">Drop Point Malioboro Kodya</h4>
                      <p className="text-[10px] text-brand-on-surface-variant mt-0.5 font-semibold">250 meter dari koordinat penjemputan</p>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-brand-outline-variant/30 shadow-sm flex gap-3 items-center hover:bg-brand-primary-container/[0.02] cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                      <Recycle className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs font-bold text-brand-on-surface">Bank Sampah Sleman Terpadu</h4>
                      <p className="text-[10px] text-brand-on-surface-variant mt-0.5 font-semibold">1.2 kilometer • Sleman Regency, YK</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6 animate-fade-in select-none">
              <div>
                <h2 className="text-xl font-bold mb-1">Ringkasan Setoran</h2>
                <p className="text-xs text-brand-on-surface-variant">Review data estimasi sebelum didata oleh penanggung jawab.</p>
              </div>

              {/* Big summaries cards */}
              <div className="bg-white rounded-2xl shadow-[0_4px_15px_rgba(46,125,50,0.06)] overflow-hidden border border-brand-surface-container">
                <div className="aspect-video relative bg-brand-surface-container-low">
                  <img
                    alt="Sorted Recyclable Close-up"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeM8aXHqdyNpaS5wCJEFUYuIb4IUnFs3qQafruv24ehf_gxm4wDgbfkbTDcgzuMpgymzl16FZLmz-UnUPiS-XIcR1zjvgWir0yGwLWWw5MO-lJLSNauU1Qdz8bXiC3PN8em2koYqRTa-RIG83drG2rM7QK5hdNM-ksL-n7tTK0p0OFgqooU4er8IvNtOTIbxBKG09kc3L4xIecCoqAYa81L8wRm12hdSwtNQ1z5XAicKZUR_bikHE9shS0ac5CWxv_DZ5MoMC7z1Jh"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-brand-primary text-white font-bold text-xs px-3 py-1.5 rounded-full shadow-lg">
                    +{calculatePoints()} Pts
                  </div>
                </div>

                <div className="p-4 space-y-3.5">
                  <div className="flex justify-between items-center pb-2 border-b border-brand-surface-container">
                    <span className="text-brand-on-surface-variant text-xs font-bold block">Jenis Sampah</span>
                    <span className="font-extrabold text-brand-on-surface text-xs block">{selectedType.name}</span>
                  </div>

                  <div className="flex justify-between items-center pb-2 border-b border-brand-surface-container">
                    <span className="text-brand-on-surface-variant text-xs font-bold block">Estimasi Berat</span>
                    <span className="font-extrabold text-brand-on-surface text-xs block">{weight} kg</span>
                  </div>

                  <div className="flex justify-between items-center pb-2 border-b border-brand-surface-container">
                    <span className="text-brand-on-surface-variant text-xs font-bold block">Metode</span>
                    <span className="font-extrabold text-brand-on-surface text-xs block uppercase">
                      {method === 'pickup' ? 'Kurir Pickup' : 'Drop-off Mandiri'}
                    </span>
                  </div>

                  {method === 'pickup' && (
                    <div className="flex justify-between items-center">
                      <span className="text-brand-on-surface-variant text-xs font-bold block">Waktu Penjemputan</span>
                      <span className="font-extrabold text-brand-on-surface text-xs block text-right">
                        {selectedDay}, {selectedTime}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Informative legal advisory message panel */}
              <div className="bg-brand-secondary-container/20 border border-brand-secondary-container/30 rounded-2xl p-4 flex gap-3">
                <Info className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
                <p className="text-[11px] font-medium text-brand-on-secondary-container leading-relaxed">
                  Mitra kurir kami tetap akan menimbang sampah Anda di lokasi. Penambahan poin riil menyesuaikan hasil pembacaan timbangan petugas.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Wizard Bottom navigation controls */}
        <div className="fixed bottom-24 left-0 w-full px-5 flex gap-4 bg-brand-surface/80 backdrop-blur-md py-4 z-40 max-w-md mx-auto">
          {step > 1 && (
            <button
              type="button"
              onClick={handleBack}
              className="flex-1 py-4 rounded-full font-bold text-sm border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/5 active:scale-95 transition-all outline-none"
            >
              Kembali
            </button>
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex-[2] py-4 rounded-full font-bold text-sm bg-brand-primary hover:bg-brand-primary/95 text-white shadow-lg active:scale-95 transition-all outline-none"
            >
              Lanjut
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={handleConfirm}
              className="flex-[2] py-4 rounded-full font-bold text-sm bg-brand-primary hover:bg-brand-primary/95 text-white shadow-lg active:scale-95 transition-all outline-none flex items-center justify-center"
            >
              {submitting ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                'Konfirmasi Setor'
              )}
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
