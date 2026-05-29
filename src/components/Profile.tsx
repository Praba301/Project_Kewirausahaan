/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../AppContext';
import { REGIONS_YOGYAKARTA } from '../data';
import {
  ArrowLeft,
  Bell,
  Camera,
  Edit,
  User,
  Lock,
  ChevronRight,
  HelpCircle,
  LogOut,
  Mail,
  Phone,
  MapPin,
  Recycle,
  ShoppingBag,
  Gift,
  CheckCircle,
  Clock,
  Coins
} from 'lucide-react';

export default function Profile() {
  const { navigate, user, deposits, transactions, notifications, markNotificationAsRead, logout, updateUser, currentScreen } = { ...useApp() };

  // Local setting states
  const [subPage, setSubPage] = useState<'none' | 'edit-profile' | 'change-password' | 'setor-history' | 'order-history' | 'notifications'>('none');
  const [activeHistoryTab, setActiveHistoryTab] = useState<'Semua' | 'Plastik' | 'Kardus' | 'Logam' | 'Kaca'>('Semua');

  useEffect(() => {
    if (currentScreen === 'profile') {
      setSubPage('none');
    } else if (currentScreen === 'edit-profile') {
      setSubPage('edit-profile');
    } else if (currentScreen === 'change-password') {
      setSubPage('change-password');
    } else if (currentScreen === 'order-history') {
      setSubPage('order-history');
    } else if (currentScreen === 'notifications') {
      setSubPage('notifications');
    }
  }, [currentScreen]);

  // Form states
  const [editName, setEditName] = useState(user.name);
  const [editEmail, setEditEmail] = useState(user.email);
  const [editPhone, setEditPhone] = useState(user.phone);
  const [editAddress, setEditAddress] = useState(user.address);

  // Password strength states
  const [newPassword, setNewPassword] = useState('');
  const [pwdStrength, setPwdStrength] = useState({ text: 'Sangat Lemah', bar: '33%', color: 'bg-red-500 text-red-500' });

  const handleUpdatePassword = (val: string) => {
    setNewPassword(val);
    if (!val) {
      setPwdStrength({ text: '', bar: '0%', color: 'bg-transparent text-transparent' });
    } else if (val.length < 5) {
      setPwdStrength({ text: 'Sangat Lemah', bar: '33%', color: 'bg-red-500 text-red-500' });
    } else if (val.length < 9) {
      setPwdStrength({ text: 'Cukup Kuat', bar: '66%', color: 'bg-yellow-500 text-yellow-500' });
    } else {
      setPwdStrength({ text: 'Sangat Kuat', bar: '100%', color: 'bg-brand-primary text-brand-primary' });
    }
  };

  const handleSaveChanges = () => {
    updateUser({
      name: editName,
      email: editEmail,
      phone: editPhone,
      address: editAddress
    });
    setSubPage('none');
  };

  const filteredHistory = deposits.filter(dep => {
    if (activeHistoryTab === 'Semua') return true;
    return dep.type.toLowerCase().includes(activeHistoryTab.toLowerCase());
  });

  // Calculate stats
  const totalTrash = deposits.reduce((sum, dep) => sum + dep.weight, 0);

  // Titles dictionary for Sub-headers
  const titles = {
    'none': 'EcoWaste',
    'edit-profile': 'Edit Profil',
    'change-password': 'Ubah Password',
    'setor-history': 'Riwayat Setor',
    'order-history': 'Riwayat Pembelian',
    'notifications': 'Notifikasi'
  };

  const handleBack = () => {
    if (subPage !== 'none') {
      setSubPage('none');
    } else {
      navigate('home');
    }
  };

  return (
    <div className="min-h-screen bg-brand-surface text-brand-on-surface max-w-md mx-auto w-full pb-32">
      {/* Dynamic Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-5 h-16 flex justify-between items-center border-b border-brand-outline-variant/20 shadow-sm select-none">
        <div className="flex items-center gap-3">
          {(subPage !== 'none' || true) && (
            <button
              onClick={handleBack}
              className="w-10 h-10 -ml-2 flex items-center justify-center hover:bg-brand-surface-container rounded-full active:scale-95 transition-all text-brand-primary"
            >
              <ArrowLeft className="w-5 h-5 animate-none" />
            </button>
          )}
          <h1 className="text-base font-bold text-brand-primary leading-tight">
            {titles[subPage]}
          </h1>
        </div>

        {subPage === 'none' && (
          <button
            onClick={() => setSubPage('notifications')}
            className="w-10 h-10 flex items-center justify-center hover:bg-brand-surface-container rounded-full active:scale-95 transition-all duration-100 relative text-brand-primary"
          >
            <Bell className="w-4 h-4" />
            {notifications.some(n => !n.isRead) && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full"></span>
            )}
          </button>
        )}
      </header>

      <main className="px-5 pt-4">
        {/* VIEW 1: PROFILE MAIN ROW */}
        {subPage === 'none' && (
          <div className="space-y-6 animate-fade-in">
            {/* Avatar block */}
            <div className="flex flex-col items-center select-none">
              <div className="relative mb-5">
                <img
                  alt="Profile Avatar"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDD0Pa_pzZVvNP2gHlDuR8yy8Ow3XTeCvPCDk_Z8h3uDKPu4p9OOnh_gH0PN9NdCjte3nelHX6wPvllf77QbiHcVAMB0zoun0tWfbipc3hDHjBUdFiV3Wg3xJdzGWHHSZfGeihNpBkA_GM6SkHSAWgHKN2l23SaJL2NJz5jEWDOl6FcLSex24it2c4wBqQ8QTW_C6JMeLSqTomSBLkRz3GDenAtdIpXCLJrw539Xfy4Q7GXj_RzQk7UCDkkgQ7UN8FXVEuNuAu4Cn_E"
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 rounded-full object-cover border-4 border-brand-secondary-container shadow-md shadow-brand-primary/10"
                />
                <button
                  onClick={() => setSubPage('edit-profile')}
                  className="absolute bottom-0 right-0 bg-brand-primary text-white p-2 rounded-full shadow-lg active:scale-95 transition-transform"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>

              <h2 className="font-extrabold text-lg text-brand-on-surface leading-tight">
                {user.name}
              </h2>
              <p className="text-xs text-brand-on-surface-variant font-medium mt-1">
                {user.email}
              </p>
            </div>

            {/* Statistics Row: Bento grids style matching screenshot explicitly */}
            <div className="grid grid-cols-3 gap-3 select-none">
              <div
                onClick={() => setSubPage('setor-history')}
                className="bg-brand-secondary-container p-4 rounded-xl flex flex-col items-center justify-center shadow-2xs hover:scale-102 transition-transform cursor-pointer border border-brand-primary-fixed-dim/20"
              >
                <span className="font-black text-sm text-brand-primary leading-none">
                  {user.points}
                </span>
                <span className="font-bold text-[9px] text-brand-on-secondary-fixed-variant mt-1.5 uppercase tracking-wide">
                  Poin
                </span>
              </div>

              <div className="bg-brand-surface-container-low p-4 rounded-xl flex flex-col items-center justify-center shadow-2xs border border-brand-surface-container-high">
                <span className="font-black text-sm text-brand-secondary leading-none">
                  {totalTrash.toFixed(1)}kg
                </span>
                <span className="font-bold text-[9px] text-brand-on-surface-variant mt-1.5 uppercase tracking-wide">
                  Sampah
                </span>
              </div>

              <div className="bg-brand-surface-container-low p-4 rounded-xl flex flex-col items-center justify-center shadow-2xs border border-brand-surface-container-high">
                <span className="font-black text-sm text-brand-secondary leading-none">
                  {deposits.length}
                </span>
                <span className="font-bold text-[9px] text-brand-on-surface-variant mt-1.5 uppercase tracking-wide">
                  Setor
                </span>
              </div>
            </div>

            {/* Account Settings Menu List */}
            <div className="space-y-2.5">
              {[
                { label: 'Edit Profil', icon: User, page: 'edit-profile' },
                { label: 'Ubah Password', icon: Lock, page: 'change-password' },
                { label: 'Riwayat Setor', icon: Recycle, page: 'setor-history' },
                { label: 'Riwayat Pembelian', icon: ShoppingBag, page: 'order-history' }
              ].map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => setSubPage(item.page as any)}
                    className="w-full flex items-center justify-between p-4 bg-white hover:bg-brand-surface-container-low rounded-2xl transition-all shadow-sm border border-brand-surface-container justify-items-center group active:scale-[0.99] cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <IconComp className="w-4.5 h-4.5 text-brand-outline" />
                      <span className="font-semibold text-xs text-brand-on-surface">{item.label}</span>
                    </div>
                    <ChevronRight className="w-4.5 h-4.5 text-brand-outline group-hover:translate-x-1 transition-transform" />
                  </button>
                );
              })}

              <div className="pt-4 border-t border-brand-outline-variant/30 mt-4 space-y-2">
                <button className="w-full flex items-center justify-between p-4 bg-white hover:bg-brand-surface-container-low rounded-2xl shadow-sm border border-brand-surface-container cursor-pointer">
                  <div className="flex items-center gap-3.5">
                    <HelpCircle className="w-4.5 h-4.5 text-brand-outline" />
                    <span className="font-semibold text-xs text-brand-on-surface">Help Center</span>
                  </div>
                  <ChevronRight className="w-4.5 h-4.5 text-brand-outline" />
                </button>

                <button
                  onClick={logout}
                  className="w-full flex items-center justify-between p-4 bg-white hover:bg-red-50 rounded-2xl shadow-sm border border-red-100 text-red-500 cursor-pointer active:scale-95"
                >
                  <div className="flex items-center gap-3.5">
                    <LogOut className="w-4.5 h-4.5" />
                    <span className="font-bold text-xs">Logout</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: EDIT PROFILE SUB PAGE */}
        {subPage === 'edit-profile' && (
          <div className="space-y-6 animate-fade-in pb-12">
            <div className="space-y-1">
              <label className="text-xs font-bold text-brand-on-surface-variant ml-1">Nama Lengkap</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-brand-outline" />
                <input
                  type="text"
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  className="w-full h-14 pl-12 pr-4 bg-brand-surface-container-low hover:bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium transition-all focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-brand-on-surface-variant ml-1">Alamat Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-brand-outline" />
                <input
                  type="email"
                  value={editEmail}
                  onChange={e => setEditEmail(e.target.value)}
                  className="w-full h-14 pl-12 pr-4 bg-brand-surface-container-low hover:bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium transition-all focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-brand-on-surface-variant ml-1">Nomor Telepon</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-brand-outline" />
                <input
                  type="tel"
                  value={editPhone}
                  onChange={e => setEditPhone(e.target.value)}
                  className="w-full h-14 pl-12 pr-4 bg-brand-surface-container-low hover:bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium transition-all focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-brand-on-surface-variant ml-1">Alamat Detail</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-5 w-4.5 h-4.5 text-brand-outline" />
                <textarea
                  value={editAddress}
                  onChange={e => setEditAddress(e.target.value)}
                  rows={3}
                  className="w-full pl-12 pr-4 p-4 bg-brand-surface-container-low hover:bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium transition-all focus:outline-none h-24 resize-none"
                />
              </div>
            </div>

            <button
              onClick={handleSaveChanges}
              className="w-full bg-brand-primary hover:bg-brand-primary-container text-white py-4 rounded-full font-bold text-sm shadow-md active:scale-95 transition-all mt-8"
            >
              Simpan Perubahan
            </button>
          </div>
        )}

        {/* VIEW 3: CHANGE PASSWORD SUB PAGE */}
        {subPage === 'change-password' && (
          <div className="space-y-6 animate-fade-in pb-12">
            <div className="space-y-1">
              <label className="text-xs font-bold text-brand-on-surface-variant ml-1">Password Saat Ini</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full h-14 px-4 bg-brand-surface-container-low hover:bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium transition-all focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-brand-on-surface-variant ml-1">Password Baru</label>
              <input
                type="password"
                placeholder="Minimal 8 karakter"
                value={newPassword}
                onChange={e => handleUpdatePassword(e.target.value)}
                className="w-full h-14 px-4 bg-brand-surface-container-low hover:bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium transition-all focus:outline-none"
              />

              {/* Password strength progress bar rating as requested */}
              {newPassword && (
                <div className="mt-3 animate-fade-in select-none">
                  <div className="flex gap-1.5 h-1.5 w-full bg-brand-outline-variant/35 rounded-full overflow-hidden">
                    <div className={`h-full transition-all duration-300 ${pwdStrength.color}`} style={{ width: pwdStrength.bar }} />
                  </div>
                  <span className={`text-[10px] font-bold mt-1 block ${pwdStrength.color}`}>
                    {pwdStrength.text}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-brand-on-surface-variant ml-1">Konfirmasi Password Baru</label>
              <input
                type="password"
                placeholder="Ulangi password baru"
                className="w-full h-14 px-4 bg-brand-surface-container-low hover:bg-brand-surface-container-low focus:bg-white border border-transparent focus:border-brand-primary rounded-2xl text-sm font-medium transition-all focus:outline-none"
              />
            </div>

            <button
              onClick={() => setSubPage('none')}
              className="w-full bg-brand-primary hover:bg-brand-primary-container text-white py-4 rounded-full font-bold text-sm shadow-md active:scale-95 transition-all mt-8"
            >
              Ubah Password
            </button>
          </div>
        )}

        {/* VIEW 4: RIWAYAT SETOR SUB PAGE */}
        {subPage === 'setor-history' && (
          <div className="space-y-5 animate-fade-in">
            {/* Category horizontal scrolling tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar -mx-5 px-5">
              {(['Semua', 'Plastik', 'Kardus', 'Logam', 'Kaca'] as const).map(tab => {
                const isActive = activeHistoryTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveHistoryTab(tab)}
                    className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all active:scale-95 cursor-pointer ${
                      isActive
                        ? 'bg-brand-primary text-white shadow-sm'
                        : 'bg-brand-surface-container-low text-brand-on-surface-variant hover:bg-brand-surface-container'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              {filteredHistory.length > 0 ? (
                filteredHistory.map(dep => {
                  const isVerified = dep.status === 'Berhasil';
                  return (
                    <div
                      key={dep.id}
                      className="p-4 bg-white rounded-2xl border border-brand-surface-container shadow-sm flex flex-col justify-between hover:scale-[1.01] transition-transform select-none"
                    >
                      <div className="flex justify-between items-start mb-2.5">
                        <div className="space-y-0.5">
                          <span className="text-[10px] text-brand-on-surface-variant font-semibold">
                            {dep.date}, {dep.time}
                          </span>
                          <h3 className="font-extrabold text-sm text-brand-on-surface">{dep.type}</h3>
                        </div>
                        
                        <span className={`px-2.5 py-1 rounded text-[9px] font-black uppercase tracking-wider leading-none shadow-2xs ${
                          isVerified ? 'bg-brand-secondary-container text-brand-on-secondary-fixed-variant' : 'bg-yellow-50 text-yellow-600'
                        }`}>
                          {dep.status}
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-xs font-semibold text-brand-on-surface-variant">
                        <span>Pemberatan: {dep.weight} kg</span>
                        <span className="text-brand-primary font-bold">+{dep.pointsEarned} Poin</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-center text-xs font-semibold text-brand-on-surface-variant my-12">Tidak ada riwayat setoran ditemukan.</p>
              )}
            </div>
          </div>
        )}

        {/* VIEW 5: RIWAYAT PEMBELIAN SUB PAGE */}
        {subPage === 'order-history' && (
          <div className="space-y-4 animate-fade-in">
            {transactions.filter(t => t.type === 'shop').length > 0 ? (
              transactions.filter(t => t.type === 'shop').map(trx => (
                <div
                  key={trx.id}
                  className="p-4 bg-white rounded-2xl border border-brand-surface-container shadow-sm flex gap-4 hover:scale-[1.01] transition-transform select-none"
                >
                  <div className="w-16 h-16 rounded-xl bg-brand-surface-container-low flex items-center justify-center text-brand-secondary">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start leading-none">
                        <h3 className="font-extrabold text-brand-on-surface text-sm max-w-[160px] truncate leading-tight">
                          {trx.title}
                        </h3>
                        <span className="text-[9px] font-black text-brand-primary uppercase tracking-wider select-none">
                          Selesai
                        </span>
                      </div>
                      <p className="text-[10px] text-brand-on-surface-variant mt-1.5 font-medium">{trx.date}</p>
                    </div>
                    
                    <span className="font-extrabold text-brand-primary text-xs mt-1 block">
                      {trx.pointsChange} EP
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-xs font-semibold text-brand-on-surface-variant my-12">Belum ada transaksi pembelian produk.</p>
            )}
          </div>
        )}

        {/* VIEW 6: NOTIFICATIONS SUB PAGE */}
        {subPage === 'notifications' && (
          <div className="space-y-4 animate-fade-in select-none">
            {notifications.map(notif => {
              // mark read on render
              if (!notif.isRead) {
                setTimeout(() => markNotificationAsRead(notif.id), 2000);
              }
              const isGift = notif.type === 'redeem';
              const isShip = notif.type === 'shipping';
              return (
                <div
                  key={notif.id}
                  className={`flex items-start gap-4 p-4.5 rounded-2xl border ${
                    !notif.isRead
                      ? 'bg-brand-secondary-container/10 border-brand-secondary-container/30'
                      : 'bg-white border-brand-surface-container'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isGift ? 'bg-yellow-50 text-yellow-600' : isShip ? 'bg-blue-50 text-blue-500' : 'bg-brand-primary-container/[0.08] text-brand-primary'
                  }`}>
                    {isGift ? <Gift className="w-5 h-5" /> : isShip ? <ShoppingBag className="w-5 h-5" /> : <Recycle className="w-5 h-5" />}
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-bold text-xs text-brand-on-surface leading-tight">
                      {notif.title}
                    </h4>
                    <p className="text-[11px] text-brand-on-surface-variant leading-relaxed">
                      {notif.message}
                    </p>
                    <span className="text-[9px] text-brand-outline-variant font-extrabold block pt-1 select-none">
                      {notif.time}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Styled Bottom Navigation Bar overlay */}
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
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-low transition-all duration-300 text-xs"
        >
          <ShoppingBag className="w-5 h-5 text-brand-outline" />
          <span className="mt-1 font-medium text-[10px] text-brand-outline">Shop</span>
        </button>

        <button
          onClick={() => { setSubPage('none'); navigate('profile'); }}
          className="flex flex-col items-center justify-center text-brand-primary font-bold active:scale-95 transition-all text-xs"
        >
          <img
            alt="User portrait rounded thumb"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEhkX-n-2E_OwdVd6eODcujqxAMASiZXuVS3XW7O5n0cpHZRA_vORrEOGRMoEQK3fpXjm-svjmNNJ7ndJjW-zzf5eJuSeCZcJc7tudnSkeb8rg3hRx1L-A-t0zVt2DjpMgOLG7sgkKgbzySo1j2wxCqweq6Qn0u9UsPY9Sx6kCeEnt7-T_qWi6PnV25JdmZmTsLZNplwbzzVCZ7sU8yALfIPOmANxgMrJtlZefghql39u0UCxqNn-OZaLU7HRtMeztoUjJ4QWxC8LA"
            referrerPolicy="no-referrer"
            className="w-5 h-5 rounded-full object-cover grayscale-0 border border-brand-primary"
          />
          <span className="mt-1 font-bold text-[10px] text-brand-primary">Profil</span>
          <span className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-0.5"></span>
        </button>
      </nav>
    </div>
  );
}
