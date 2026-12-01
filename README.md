# Bank Aksara — Website Simulasi Perbankan Digital

**Bank Aksara** (*Akses Keuangan Sederhana dan Terpercaya*) adalah prototype website simulasi perbankan digital yang dirancang untuk menghadirkan pengalaman layanan keuangan digital yang praktis, transparan, modern, dan mudah dipahami.

> **Catatan Simulasi Akademik:** Seluruh data rekening, saldo, riwayat transaksi, suku bunga, kalkulator deposito, dan pengajuan kredit pada website ini merupakan data simulasi untuk keperluan proyek akademik dan bukan layanan perbankan resmi.

---

## Teknologi yang Digunakan

- **Vite** (Build tool & development server)
- **HTML5 & CSS3** (Modular template imports & custom CSS variables/animations)
- **JavaScript ES Modules** (Vanilla JS terstruktur tanpa framework)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Web Storage API (`localStorage`)** untuk penyimpanan data simulasi di sisi klien

---

## Struktur Folder

```text
BankAksara/
├── public/
│   └── assets/
│       ├── icon-bank-aksara.png
│       └── logo-bank-aksara.png
├── src/
│   ├── app/
│   │   └── BankAksaraApp.js
│   ├── components/
│   │   ├── chatbot.html
│   │   ├── footer.html
│   │   ├── header.html
│   │   ├── modals.html
│   │   └── product-card.js
│   ├── data/
│   │   └── bank-data.js
│   ├── features/
│   │   ├── account.js
│   │   ├── authentication.js
│   │   ├── chatbot.js
│   │   ├── credit.js
│   │   ├── deposit-calculator.js
│   │   ├── navigation.js
│   │   ├── qris.js
│   │   ├── savings.js
│   │   └── transactions.js
│   ├── sections/
│   │   ├── credit.html
│   │   ├── dashboard.html
│   │   ├── profile.html
│   │   ├── savings.html
│   │   └── transactions.html
│   ├── services/
│   │   └── storage.js
│   ├── styles/
│   │   ├── animations.css
│   │   ├── base.css
│   │   ├── components.css
│   │   ├── layout.css
│   │   ├── main.css
│   │   └── variables.css
│   ├── utils/
│   │   ├── currency.js
│   │   └── validation.js
│   └── main.js
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Fitur Website

1. **Pembukaan Rekening Online** — Aktivasi rekening simulasi Aksara Saver lengkap dengan setoran awal dan pembuatan 6-digit PIN.
2. **Dashboard & Kartu ATM 3D Flip** — Informasi saldo (dengan toggle visibilitas), salin nomor rekening, dan kartu debit virtual 3D interaktif.
3. **Profil Nasabah & Keamanan PIN** — Ubah nomor telepon, alamat email, dan 6-digit PIN transaksi.
4. **Produk Simpanan & Persyaratan** — Katalog *Aksara Saver*, *Aksara Giro Bisnis*, dan *Aksara Maxima Deposito* dengan rincian keuntungan, fasilitas, serta accordion persyaratan masing-masing produk.
5. **Kalkulator Bunga Deposito** — Simulasi perhitungan bunga kotor, pajak (default 20%, dapat disesuaikan), bunga bersih, dan total pencairan jatuh tempo secara real-time.
6. **Produk Kredit & Pengajuan Kredit** — Katalog *KTA Aksara Flexi* dan *Aksara Modal Usaha UMKM* beserta persyaratan dan formulir pengajuan kredit simulasi.
7. **Layanan Transaksi Digital** — Transfer sesama Bank Aksara & antarbank (BI-FAST / Realtime), Pembayaran Tagihan, Top Up E-Wallet, serta QRIS Aksara Pay (Terima dari Pembeli & Bayar ke Merchant).
8. **Otorisasi PIN & Bukti Transaksi** — Verifikasi 6-digit PIN sebelum transaksi debet, riwayat mutasi dengan filter & pencarian, serta cetak struk bukti transaksi.
9. **Chatbot Aksara Care** — Asisten virtual simulasi dengan FAQ cepat dan respons interaktif.

---

## Cara Menjalankan Proyek

Pastikan Node.js (v18 atau lebih baru) dan npm sudah terpasang.

1. Masuk ke direktori proyek dan instal dependensi:
   ```bash
   npm install
   ```
2. Jalankan server pengembangan Vite:
   ```bash
   npm run dev
   ```
3. Buka URL lokal yang ditampilkan di terminal (biasanya `http://localhost:5173`).

---

## Cara Build

Untuk membuat bundle produksi ke dalam folder `dist/`:

```bash
npm run build
```

Untuk melihat pratinjau hasil build produksi secara lokal:

```bash
npm run preview
```

---

## Cara Deployment ke Vercel (via GitHub)

1. Inisialisasi Git (jika belum) dan unggah repositori ke GitHub (folder `node_modules/` dan `dist/` sudah dikecualikan melalui `.gitignore`).
2. Masuk ke dashboard [Vercel](https://vercel.com) dan pilih **Add New Project**.
3. Impor repositori GitHub `BankAksara`.
4. Pastikan pengaturan build terdeteksi sebagai **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Klik **Deploy** untuk mempublikasikan aplikasi.
