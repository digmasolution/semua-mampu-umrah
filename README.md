# SemuaMampuUmrah - Aplikasi Tabungan Umrah

Aplikasi mobile-first untuk tabungan umrah dengan sistem verifikasi transfer dan tracking progress yang mudah digunakan.

## 🌟 Fitur Utama

- **Dashboard Tabungan**: Menampilkan progress tabungan dengan visualisasi yang menarik
- **Sistem Deposit**: Pilihan nominal cepat dan input manual untuk kemudahan
- **Instruksi Pembayaran**: Transfer dengan kode unik 3 digit untuk verifikasi otomatis
- **Upload Bukti**: Sistem upload foto bukti transfer dengan preview
- **Riwayat Transaksi**: Tracking semua transaksi dengan status verifikasi
- **Islamic Theme**: Desain dengan tema Islami yang nyaman dipandang

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- NPM atau Yarn

### Instalasi
```bash
# Clone repository
git clone <repository-url>
cd semua-mampu-umrah

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5000`

## 📱 Alur Aplikasi (4 Layar Utama)

### 1. Dashboard (Layar Utama)
- Salam dan info pengguna
- Total saldo dan progress bar
- Tombol "Tabung Sekarang" dan "Riwayat Transaksi"
- Quick stats bulanan

### 2. Pilih Jumlah Tabungan
- Pilihan cepat: Rp 100K, 250K, 500K, 1M
- Input manual untuk nominal custom
- Minimum tabungan Rp 50.000
- Validasi dan informasi penting

### 3. Instruksi Pembayaran
- Nominal transfer dengan kode unik
- Detail rekening Bank Syariah Indonesia
- Tombol copy untuk kemudahan
- Countdown timer batas waktu
- Langkah-langkah transfer

### 4. Upload Bukti Transfer
- Drag & drop atau pilih file
- Preview gambar sebelum upload
- Detail transaksi lengkap
- Validasi file (JPG/PNG, max 5MB)
- Modal konfirmasi sukses

## 🏗️ Arsitektur Teknis

### Frontend
- **React 18** dengan TypeScript
- **Vite** untuk build tool yang cepat
- **Tailwind CSS** dengan tema Islamic
- **shadcn/ui** untuk komponen UI
- **TanStack Query** untuk state management
- **Wouter** untuk routing ringan

### Backend
- **Express.js** dengan TypeScript
- **Multer** untuk file upload
- **Drizzle ORM** dengan PostgreSQL
- **Zod** untuk validasi schema
- **In-memory storage** untuk development

### Database Schema
```typescript
// Users
id, username, memberNumber, totalSavings, targetAmount

// Transactions  
id, userId, amount, uniqueCode, totalTransfer, status, receiptUrl, createdAt, verifiedAt
```

## 📁 Struktur Project

```
├── client/
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/         # Main screens
│   │   ├── lib/           # Utilities & config
│   │   └── hooks/         # Custom hooks
├── server/
│   ├── index.ts          # Server setup
│   ├── routes.ts         # API endpoints
│   └── storage.ts        # Data layer
├── shared/
│   └── schema.ts         # Shared types & validation
└── uploads/              # File storage
```

## 🔧 Development Guidelines

### Menjalankan Development
```bash
npm run dev  # Starts both frontend & backend
```

### Code Style
- TypeScript strict mode
- ESLint + Prettier configuration
- Komponen dengan data-testid untuk testing
- Dokumentasi dalam Bahasa Indonesia

### Git Workflow
```bash
# Feature branch
git checkout -b feature/nama-fitur
git commit -m "feat: deskripsi fitur"
git push origin feature/nama-fitur

# Create Pull Request for review
```

## 🧪 Testing

### Manual Testing Flow
1. Buka dashboard → cek progress bar dan data user
2. Klik "Tabung Sekarang" → pilih nominal → lanjutkan
3. Lihat instruksi transfer → copy nominal dan rekening
4. Upload bukti transfer → cek preview dan submit
5. Kembali ke dashboard → cek riwayat transaksi

### Data Demo
- User: Ahmad Fauzi (No. 12345)
- Saldo: Rp 8.750.000 dari target Rp 25.000.000
- Transaksi demo tersedia untuk testing

## 🌐 Deployment

### Production Setup
1. Setup PostgreSQL database
2. Configure environment variables
3. Build production assets: `npm run build`
4. Deploy to hosting platform (Vercel, Railway, dll)

### Environment Variables
```env
DATABASE_URL=postgresql://...
NODE_ENV=production
PORT=5000
```

## 🤝 Tim Development

### Untuk Developer Baru
1. Baca dokumentasi ini lengkap
2. Setup development environment
3. Jalankan aplikasi dan test manual
4. Baca code di `client/src/pages/` untuk flow utama
5. Cek `server/routes.ts` untuk API endpoints

### Kontribusi
- Fork repository
- Create feature branch
- Commit dengan pesan yang jelas
- Submit Pull Request dengan deskripsi lengkap
- Pastikan testing manual sudah dilakukan

## 📞 Support

Untuk pertanyaan teknis atau bug report, silakan buat issue di GitHub repository ini dengan detail:
- Langkah reproduksi bug
- Screenshot jika perlu
- Browser dan device yang digunakan
- Console error logs

---

**SemuaMampuUmrah** - Memudahkan perjalanan ibadah umrah melalui teknologi 🕌