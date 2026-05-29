/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../AppContext';
import { REGIONS_YOGYAKARTA } from '../data';
import { ArrowLeft, User, Phone, Mail, Lock, Eye, EyeOff, MapPin, CheckCircle } from 'lucide-react';

export default function Register() {
  const { register, navigate } = useApp();
  
  // States
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPwd1, setShowPwd1] = useState(false);
  const [showPwd2, setShowPwd2] = useState(false);
  
  // Regional states
  const [address, setAddress] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedVillage, setSelectedVillage] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [terms, setTerms] = useState(false);
  
  const [villagesList, setVillagesList] = useState<{ id: string; name: string }[]>([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Filter village dropdown based on selected district
  useEffect(() => {
    if (selectedDistrict) {
      const filtered = REGIONS_YOGYAKARTA.villages.filter(
        v => v.districtId === selectedDistrict
      );
      setVillagesList(filtered);
      setSelectedVillage('');
    } else {
      setVillagesList([]);
    }
  }, [selectedDistrict]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name || !whatsapp || !email || !password || !address || !selectedDistrict || !selectedVillage || !zipCode) {
      setErrorMsg('Semua kolom wajib diisi!');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Konfirmasi password tidak cocok dengan password baru!');
      return;
    }

    if (password.length < 8) {
      setErrorMsg('Password harus memiliki minimal 8 karakter!');
      return;
    }

    if (!terms) {
      setErrorMsg('Anda harus menyetujui Syarat & Ketentuan kami!');
      return;
    }

    setLoading(true);

    // Simulate registration delay
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  const handleStartApp = () => {
    // Save to global user context
    const districtName = REGIONS_YOGYAKARTA.districts.find(d => d.id === selectedDistrict)?.name || selectedDistrict;
    const villageName = REGIONS_YOGYAKARTA.villages.find(v => v.id === selectedVillage)?.name || selectedVillage;
    
    register({
      name,
      email,
      phone: whatsapp,
      address,
      district: districtName,
      village: villageName,
      zipCode
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface pb-12 max-w-md mx-auto w-full">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 flex justify-between items-center px-4 h-16 w-full bg-surface shadow-sm">
        <button
          onClick={() => navigate('login')}
          className="p-2 hover:bg-brand-surface-container rounded-full transition-all active:scale-95 duration-100"
        >
          <ArrowLeft className="w-5 h-5 text-brand-primary" />
        </button>
        <h1 className="text-xl font-bold text-brand-primary">EcoWaste</h1>
        <div className="w-9" /> {/* Spacer for symmetry */}
      </header>

      <main className="flex-1 px-5 pt-4">
        {/* Welcome Section */}
        <section className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-brand-on-surface mb-1">
            Buat Akun EcoWaste
          </h2>
          <p className="text-xs text-brand-on-surface-variant font-medium">
            Bergabung dan mulai ubah sampahmu jadi nilai!
          </p>
        </section>

        {errorMsg && (
          <div className="mb-4 text-xs font-semibold bg-red-50 text-red-600 border border-red-200 py-3 px-4 rounded-xl">
            {errorMsg}
          </div>
        )}

        {/* Wizard Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Full Name */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-brand-on-surface-variant ml-1">
              Nama Lengkap
            </label>
            <div className="relative">
              <input
                type="text"
                value={name}
                required
                onChange={e => setName(e.target.value)}
                placeholder="Contoh: Budi Santoso"
                className="w-full h-14 pl-12 pr-4 bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium focus:outline-none transition-all"
              />
              <User className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-brand-on-surface-variant" />
            </div>
          </div>

          {/* WhatsApp & Email */}
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-brand-on-surface-variant ml-1">
                Nomor WhatsApp
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={whatsapp}
                  required
                  onChange={e => setWhatsapp(e.target.value)}
                  placeholder="08..."
                  className="w-full h-14 pl-12 pr-4 bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium focus:outline-none transition-all"
                />
                <Phone className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-brand-on-surface-variant" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-brand-on-surface-variant ml-1">
                Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  required
                  onChange={e => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full h-14 pl-12 pr-4 bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium focus:outline-none transition-all"
                />
                <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-brand-on-surface-variant" />
              </div>
            </div>
          </div>

          {/* Password Blocks */}
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-brand-on-surface-variant ml-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPwd1 ? 'text' : 'password'}
                  value={password}
                  required
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Min. 8 karakter"
                  className="w-full h-14 pl-12 pr-12 bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium focus:outline-none transition-all"
                />
                <Lock className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-brand-on-surface-variant" />
                <button
                  type="button"
                  onClick={() => setShowPwd1(!showPwd1)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-on-surface-variant hover:text-brand-primary"
                >
                  {showPwd1 ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-brand-on-surface-variant ml-1">
                Konfirmasi Password
              </label>
              <div className="relative">
                <input
                  type={showPwd2 ? 'text' : 'password'}
                  value={confirmPassword}
                  required
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi password"
                  className="w-full h-14 pl-12 pr-12 bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium focus:outline-none transition-all"
                />
                <Lock className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-brand-on-surface-variant" />
                <button
                  type="button"
                  onClick={() => setShowPwd2(!showPwd2)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-on-surface-variant hover:text-brand-primary"
                >
                  {showPwd2 ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Section Divider */}
          <div className="pt-4 pb-2 border-t border-brand-outline-variant/30 mt-6 md:mt-8">
            <span className="text-xs font-bold text-brand-primary tracking-wider uppercase block">
              INFORMASI ALAMAT PENJEMPUTAN
            </span>
          </div>

          {/* Alamat Lengkap */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-brand-on-surface-variant ml-1">
              Alamat Lengkap
            </label>
            <div className="relative">
              <textarea
                value={address}
                required
                onChange={e => setAddress(e.target.value)}
                placeholder="Nama jalan, nomor rumah, RT/RW..."
                className="w-full pl-12 pr-4 p-4 bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium focus:outline-none transition-all resize-none h-24"
              />
              <MapPin className="w-5 h-5 absolute left-4 top-5 text-brand-on-surface-variant" />
            </div>
          </div>

          {/* Regional details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-brand-on-surface-variant ml-1">
                Kecamatan
              </label>
              <select
                value={selectedDistrict}
                required
                onChange={e => setSelectedDistrict(e.target.value)}
                className="w-full h-14 px-4 bg-brand-surface-container-low focus:bg-white focus:outline-none border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium transition-all"
              >
                <option value="" disabled>Pilih Kec...</option>
                {REGIONS_YOGYAKARTA.districts.map(d => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-brand-on-surface-variant ml-1">
                Kelurahan
              </label>
              <select
                value={selectedVillage}
                required
                disabled={!selectedDistrict}
                onChange={e => setSelectedVillage(e.target.value)}
                className="w-full h-14 px-4 bg-brand-surface-container-low disabled:opacity-40 focus:bg-white focus:outline-none border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium transition-all"
              >
                <option value="" disabled>Pilih Kel...</option>
                {villagesList.map(v => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* ZIP Code */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-brand-on-surface-variant ml-1">
              Kode Pos
            </label>
            <input
              type="text"
              value={zipCode}
              required
              onChange={e => setZipCode(e.target.value)}
              placeholder="55xxx"
              className="w-full h-14 px-4 bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium focus:outline-none transition-all"
            />
          </div>

          {/* ToS Checkbox */}
          <div className="flex items-start gap-3 py-2">
            <input
              type="checkbox"
              id="terms"
              checked={terms}
              onChange={e => setTerms(e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-brand-outline-variant text-brand-primary focus:ring-brand-primary cursor-pointer"
            />
            <label htmlFor="terms" className="text-xs font-medium text-brand-on-surface-variant leading-relaxed cursor-pointer select-none">
              Saya menyetujui <a href="#" className="text-brand-primary font-bold hover:underline">Syarat & Ketentuan</a> serta <a href="#" className="text-brand-primary font-bold hover:underline">Kebijakan Privasi</a> EcoWaste Yogyakarta.
            </label>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-14 bg-brand-primary hover:bg-brand-primary-container text-white font-bold rounded-full shadow-lg hover:shadow-brand-primary/20 active:scale-[0.98] transition-all disabled:opacity-50 mt-6 flex items-center justify-center"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              'Daftar'
            )}
          </button>
        </form>

        <p className="text-center text-sm text-brand-on-surface-variant mt-6">
          Sudah punya akun?{' '}
          <button
            onClick={() => navigate('login')}
            className="text-brand-primary font-bold hover:underline"
          >
            Masuk Sekarang
          </button>
        </p>
      </main>

      {/* SUCCESS OVERLAY MODAL */}
      {success && (
        <div className="fixed inset-0 bg-brand-on-surface/50 backdrop-blur-sm z-[100] flex items-center justify-center p-6 select-none animate-fade-in">
          <div className="bg-white rounded-3xl p-8 text-center shadow-xl max-w-xs w-full animate-success-pop">
            <div className="w-20 h-20 bg-brand-primary-container text-brand-primary rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-lg font-bold text-brand-on-surface mb-1">
              Akun Berhasil Dibuat!
            </h3>
            <p className="text-xs text-brand-on-surface-variant mb-6 leading-relaxed">
              Selamat bergabung di EcoWaste Yogyakarta. Mari mulai perjalanan hijaumu demi kota yang bersahaja!
            </p>
            <button
              onClick={handleStartApp}
              className="w-full h-12 bg-brand-primary hover:bg-brand-primary/95 text-white rounded-full font-bold text-sm transition-all shadow-md active:scale-95"
            >
              Mulai Sekarang
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
