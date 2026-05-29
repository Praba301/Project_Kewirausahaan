/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, TrashDeposit, TransactionInfo, NotificationItem } from './types';

export interface OnboardingSlide {
  title: string;
  desc: string;
  image: string;
  badge: string;
}

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    title: "Setor Sampah, Dapat Poin",
    desc: "Jadikan kebiasaan baikmu sebagai langkah nyata menyelamatkan bumi Yogyakarta.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKzUsN3dQdrBp_5sK2JDxQBBywnlIGjS5exhZb1DSquB-D4RffG9F2wONp5A_Tl2RnkkhfqZ8RCJxQJCj9tkclPuyvARtNEaNE-01s8xIYHAWc_ONFGjKnw_7y5W-3jsQymaUzSjZ4C4j8r-W6_2uUchRbpyoK9r1SX4GcgRyv5fPe2SAq_UVFXmW06fOJpttUC0zNHn8B6DzOCztWUb8HT8rs1LNQQwLy7v8x2w57CXYyU4raczA-dOWsgj7O9Wz3koaEQoYt-P9Y",
    badge: "Eco-Impact"
  },
  {
    title: "Tukar Poin dengan Produk Daur Ulang",
    desc: "Kumpulkan poin dari setiap setoran sampahmu dan tukarkan dengan produk ramah lingkungan.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYX5jaSJo99SCC9Xk5AL_F6fmbzCCuvhjJwdY1_vP_Cvt3N4ju4XrB14Y84VsGnt_OeLuoZ50yGEvZjANqn7RYASM4XZCSpDbdWeQWgieTjkLRvfjTy_n3lcftOKipxBYN0hIN5pbr7IxY7XuEymF0Tf_iVkWHhGzbvmtT8sjNe-1TorouXp60Z1nPwhCdsaFQRXMc6g4f4JhmzfTq4Y-7vJBfSsZeZNun6U9GB9r03-dDT-TOyi-5NA3xTB48lCN5yNvSticJGgMH",
    badge: "Eco-Friendly"
  },
  {
    title: "Bantu Lingkungan Yogyakarta",
    desc: "Bersama komunitas, mari kita wujudkan kota Yogyakarta yang lebih bersih dan berkelanjutan.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAFQAco4ePgkbghc9gIAYWvkmZS7fxP46z-bvoSaV1OPKcWthPJwROI-53W0HngdNzku-Pk6bzB536HlYg4r3hfASGFDSIrmKiIl0rjAu0zE5P7QGOU7qMzAXlC9SyYiDX5OgPxtC_C3cY5Ba893zMtOMyLVX6mc8lMNgsFVz82SYygtqHY_BDnpOVeM1T6q83xxT7ruQAcGvSvGD-U9WjIqPKRtV5NfwhaWrMHL6A91P8LmlxEIkmDGMAJdwzzoC641j90niF58Xeh",
    badge: "Eco-Community"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "vas-bunga",
    name: "Vas Bunga Keramik",
    price: 25000,
    pointsPrice: 1667,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZSnnPos2HL6_dSRyDwEhA5E9aaWJsmdFU3m0QtOaBsszthdCzS29Wf0eKFxLdOA20jaYrZqT_5iavVJ4oc7xXuOiqQbJWQz7T6ohGNpT0KOh8hXkJaTNBMOPrC9NHcD7MTAPQrpsK3BwtT4psaZ6amHeZLjLGFPy4AfgMpI9pYXLkfMaewKFYAPa_24uDmvETAEa5i-XHYIGgJrRCBg50IugkZXkRL04C44vely0BS6N0mrlyPKP4ag0JYR1hSnve-uj_c2wS1gSt",
    description: "Vas bunga keramik dengan tekstur organik buatan tangan pengrajin lokal Bantul. Sangat cantik untuk diletakkan di meja tamu dengan satu tangkai bunga kering.",
    tags: ["Recycled", "Serat Alam"],
    isRecycled: true,
    isSale: false,
    ecoImpact: 45,
    origin: "Kasongan, Bantul"
  },
  {
    id: "gantungan-kunci",
    name: "Gantungan Kunci Daur Ulang",
    price: 10000,
    pointsPrice: 667,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQvMkwCr2XkOxDR1y-LdTz_UdDB1zdSI-8D5Ibv3k3yySQq9G3Rkce31aDLcuOmCeZwiSi1n5A6BKM50v7cdzWTW_GNQqVe-j5Maklfjs1f1rSR9J2Ykz2xWmIG4FN0wg76EhRmxTvwbzzVe3oswV2KuaXntBaeEKBJbDhbpvl4wYpeHY3US5ddQ0SX8BMBiq6NubYT-qCDkrBecjGK2mbAv43KHVJTxsDSRUwqPnlE9-x91i8YthCwEl-K7MS3t4y6Ib3aORN88U0",
    description: "Gantungan kunci bernilai seni tinggi yang didaur ulang dari plastik bekas berwarna-warni. Setiap gantungan kunci memiliki pola abstrak unik yang berbeda satu sama lain.",
    tags: ["Recycled", "Accs"],
    isRecycled: true,
    isSale: false,
    ecoImpact: 15,
    origin: "Kodya Yogyakarta"
  },
  {
    id: "celengan-kardus",
    name: "Celengan Kardus Estetik",
    price: 20000,
    pointsPrice: 1334,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvegUkC04_WUpI_zeZve5smR2uPLkDGTdqAnh-aor02-oP7Yl-MdrSDHZh_F8i-COCmeXE-Qt2jZknZh5MLPQa3jfLyoO-MykEvAXV4izrFwmlthYQ5auGtRu1OWFLVycRkwleMMlypd32Ccj3_CNkIfDpu7nSjbEkAxWQGJfIj4GfU7WQjKVJJUERiKg_3ihp4QtZ3-P7snH4fYslW8maRhLIGrDG_taRZcanOGkBWvMmLliytcS8X0HnFaIS920-exnCCEDVNLu3",
    description: "Celengan berbentuk babi yang didesain secara kreatif menggunakan bahan kardus tebal daur ulang. Menawarkan keindahan minimalis yang cocok menghiasi meja belajar atau kantor Anda.",
    tags: ["Recycled", "Craft"],
    isRecycled: true,
    isSale: false,
    ecoImpact: 25,
    origin: "Sleman, Yogyakarta"
  },
  {
    id: "ecogift-set",
    name: "EcoGift Set Lengkap",
    price: 45000,
    pointsPrice: 3000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuATj-ksRf-gRoZdkjyR6BTE508gyma-1eTE1UGvNnwyj292ZT3i9CVSwH7gY6WiLaHDJdhXLcwqexD3R1fAbYW11POg_b5y-yjovQs01cQ1kVENtrQaDUHg5fgv7DUgTOIMGkhurHqYnxT5OFRd6viBtfNEufdwMycsEliyNUFlK8x3gMFRSASlsKJZxBYo8owUUG-218MN6K3F4uQYSrpOOlTU8722aPoYDY6NXc1vA2STP7-TAEE9FH2pLCn27X_9jf8Bh9iom6-3",
    description: "Paket kado ramah lingkungan yang berisi peralatan makan bambu, gelas jar kaca yang dapat dipakai ulang, dan sabun mandi herbal artisan. Sempurna untuk paket pemula gaya hidup berkelanjutan.",
    tags: ["Recycled", "Featured", "Sale"],
    isRecycled: true,
    isSale: true,
    ecoImpact: 120,
    origin: "Kotagede, Yogyakarta"
  },
  {
    id: "upcycled-canvas-tote",
    name: "Upcycled Canvas Tote",
    price: 85000,
    pointsPrice: 850,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJb1jXyY5hpAK-cAc7Bl-48KAOt7R0c6JEitn5FzECglpFsStrl39n-doZUtgUb5RojaRay9053BMkO9OZ5Me0FjvFjEMj5-kMXOHp2rUZBjw-P4adH8tFA_enMFzSYBC1-Hyj8Asg8HyxW3MOF_6YhFERMZATCgBb1sVVl5kDm8bpoVW7fwT7Tkth9twxGodrJSZLl_5zigL3yjDmDlAPwKoYc38y6qKDHLS5MHg0sU5kVzulf8xAUBnbKhq6lJic6vaUi6yZV4gn",
    description: "Tote bag buatan tangan pengrajin Kotagede, Yogyakarta menggunakan sisa-sisa kain kanvas upcycled tekstil industri kreatif. Sangat tebal, kuat, berpenampilan kalem, dilengkapi kompartemen yang cukup lapang.",
    tags: ["Recycled Fabric", "Local Artisans"],
    isRecycled: true,
    isSale: false,
    ecoImpact: 180,
    origin: "Kotagede, Yogyakarta"
  },
  {
    id: "botol-bambu",
    name: "Botol Bambu Organik",
    price: 40000,
    pointsPrice: 45,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfMZKYsNPKji4lsxB4LTK4lQX7JWZdEuFMUgDBhl-2eBrzLuRbvcefSnpnY6ntEn9PwyHrG2nYC13544Z1ObAF3rqgde9uMgga2kGasuE8DPix470RkAniF-fcMgA3px8XP97BusGbNeYmb2jSpXLDtPMDMgoTnQ-hHrCglZDPnuXY14TapwrMelxoMhp5zw3IR64wG6LR0Oz3X9opuVFoTAmNss5gqG-Ei_KFG-2rz1d5FpAJ6zc7J7DmkhvkOnKOjqgmxSwE2DGc",
    description: "Thermos botol minum ramah lingkungan dengan selubung luar berbahan bambu asli Kulon Progo dan lapisan dalam kaca borosilikat yang aman untuk minuman panas maupun dingin.",
    tags: ["Eco-Life"],
    isRecycled: false,
    isSale: false,
    ecoImpact: 50,
    origin: "Kulon Progo, Yogyakarta"
  },
  {
    id: "totebag-canvas",
    name: "Totebag Canvas Minimalis",
    price: 30000,
    pointsPrice: 30,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-6MG9RetOnERo_Px0JFpvP1CK00EXNHDOIC-u4E4DMik-bxP_Ok16W14xJ7XzdTLTqlStrIcPYbTKJHz_hgTG_XUmIGOzkqPdZIiBQ1IrTTGM3uEnTqwFDnEJzDmS0MCVNPeoAUR1JCPW7XxMGyePWiJswCknxRRXqx-hYDcG80bx3QNRPLInnuhyVJkfXEDOoqV1_67x_SkpEAutKeRQtSouuz1oSbvqDnmQ5EYD3GtkSELiagG044kOJXYpf_xiMQxRkWm7J4yD",
    description: "Totebag kain katun organik bersertifikat dengan ilustrasi daun estetik berwarna hijau tua. Praktis dilipat dan dibawa di saku celana untuk persiapan berbelanja mendadak.",
    tags: ["Recycled", "Bag"],
    isRecycled: true,
    isSale: false,
    ecoImpact: 30,
    origin: "Sleman, Yogyakarta"
  },
  {
    id: "sedotan-bambu",
    name: "Sedotan Bambu Alami",
    price: 15000,
    pointsPrice: 15,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASxeGpxN4b04nq5cnjZTuRDsWuNum-TwPMyerJacE3YI8MmFydF70_fEkhZc7M2peo3yAVJ53m5-3Q-08tezJ5OCbI5NPRAo4US4zpdD5nxgvlx7M67aGIJv9-v0hprvprg2y9t3_tPvB2J-OC1h1F5Eh5_BQncuN-fdSQ4tmQ9B5vbwueceINIw-EzbkjCQW_diFo3vNrdGuNm7k4oRkXSWoKFcSRHMRuo3GqyPYwW1zJ7kOAY3u530tZoE2gAAFsKiC1k9iXmRzw",
    description: "Satu set sedotan organik ramah bumi yang dibuat dari ranting bambu kecil pilihan lengkap dengan sikat pembersih serabut kelapa dan kantong kain blacu pembungkus.",
    tags: ["Bambu", "Kitchen"],
    isRecycled: false,
    isSale: false,
    ecoImpact: 10,
    origin: "Pajangan, Bantul"
  }
];

export const INITIAL_DEPOSITS: TrashDeposit[] = [
  {
    id: "dep-1",
    type: "Plastik PET",
    weight: 3.5,
    pointsEarned: 250,
    date: "28 Mei 2026",
    time: "14:20",
    method: "pickup",
    status: "Berhasil",
    address: "Jl. Malioboro No. 12, Sosromenduran, Gedong Tengen, Yogyakarta"
  },
  {
    id: "dep-2",
    type: "Kardus & Karton",
    weight: 5.0,
    pointsEarned: 150,
    date: "25 Mei 2026",
    time: "15:20",
    method: "dropoff",
    status: "Berhasil"
  }
];

export const INITIAL_TRANSACTIONS: TransactionInfo[] = [
  {
    id: "trx-1",
    title: "Setor Plastik PET",
    date: "28 Mei 2026 • 14:20",
    pointsChange: 250,
    type: "setor"
  },
  {
    id: "trx-2",
    title: "Tukar Totebag Canvas",
    date: "25 Mei 2026 • 09:15",
    pointsChange: -30,
    type: "shop"
  },
  {
    id: "trx-3",
    title: "Referral Bonus",
    date: "24 Mei 2026 • 18:45",
    pointsChange: 500,
    type: "referral"
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "Reward Siap Diklaim!",
    message: "Selamat! Kamu berhasil mencapai target mingguan mengumpulkan 5kg sampah plastik. Klaim 100 poin bonus sekarang!",
    time: "2 menit yang lalu",
    isRead: false,
    type: "redeem"
  },
  {
    id: "notif-2",
    title: "Pesanan Dikirim",
    message: "Totebag upcycled kanvas ramah lingkunganmu sedang dikemas dan dikirim menggunakan armada go-green kurir mitra Kotagede.",
    time: "1 jam yang lalu",
    isRead: false,
    type: "shipping"
  },
  {
    id: "notif-3",
    title: "Verifikasi Setor Berhasil",
    message: "Setoran sampah seberat 3.5kg plastik PET Anda telah diverifikasi oleh petugas bank sampah. Poin sebanyak 250 EP sudah didepositkan ke dompet Anda.",
    time: "Kemarin, 14:20",
    isRead: true,
    type: "setor"
  }
];

export const REGIONS_YOGYAKARTA = {
  districts: [
    { id: "depok", name: "Depok" },
    { id: "mlati", name: "Mlati" },
    { id: "gamping", name: "Gamping" },
    { id: "ngaglik", name: "Ngaglik" },
    { id: "umbulharjo", name: "Umbulharjo" },
    { id: "kotagede", name: "Kotagede" }
  ],
  villages: [
    { id: "caturtunggal", districtId: "depok", name: "Caturtunggal" },
    { id: "maguwoharjo", districtId: "depok", name: "Maguwoharjo" },
    { id: "sinduharjo", districtId: "ngaglik", name: "Sinduharjo" },
    { id: "sariharjo", districtId: "ngaglik", name: "Sariharjo" },
    { id: "rejosari", districtId: "gamping", name: "Rejosari" },
    { id: "purbayan", districtId: "kotagede", name: "Purbayan" },
    { id: "semaki", districtId: "umbulharjo", name: "Semaki" }
  ]
};
