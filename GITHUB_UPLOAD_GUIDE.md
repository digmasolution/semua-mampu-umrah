# Panduan Upload ke GitHub

## Langkah-langkah Upload Project SemuaMampuUmrah

### 1. Persiapan GitHub Repository

1. Login ke GitHub dengan akun:
   - Email: digmasolution@gmail.com
   - Password: 11jTKLm0sa1Rfa/D!12

2. Buat repository baru:
   - Klik tombol "New" atau "+"
   - Nama repository: `semua-mampu-umrah`
   - Description: `Islamic Umrah savings web application - Mobile-first PWA for tracking Umrah pilgrimage savings`
   - Set sebagai **Public** (agar tim bisa akses)
   - **JANGAN** centang "Add a README file" (karena sudah ada)
   - Klik "Create repository"

### 2. Upload via Git Commands (Rekomended)

Jalankan command berikut di terminal Replit:

```bash
# 1. Inisialisasi git repository
git init

# 2. Tambahkan remote GitHub repository (ganti URL dengan repository Anda)
git remote add origin https://github.com/digmasolution/semua-mampu-umrah.git

# 3. Tambahkan semua file ke staging
git add .

# 4. Commit pertama
git commit -m "Initial commit: SemuaMampuUmrah Islamic savings app

- Complete React frontend with 4 main screens (Dashboard, Deposit, Payment, Upload)
- Express.js backend with transaction management
- Mobile-first responsive design with Islamic theme
- Receipt upload system with verification workflow
- PostgreSQL database integration
- Complete documentation for team collaboration"

# 5. Push ke GitHub
git push -u origin main
```

**Jika diminta login saat push:**
- Username: digmasolution@gmail.com
- Password: 11jTKLm0sa1Rfa/D!12

### 3. Upload via GitHub Web Interface (Alternatif)

Jika git commands tidak berhasil:

1. Download semua file project dari Replit:
   - Klik menu 3 titik di file explorer
   - Pilih "Download as zip"
   - Extract di komputer Anda

2. Upload ke GitHub:
   - Buka repository yang sudah dibuat
   - Klik "uploading an existing file"
   - Drag & drop semua file/folder (kecuali node_modules)
   - Tulis commit message: "Initial commit: SemuaMampuUmrah app"
   - Klik "Commit changes"

### 4. File Yang Harus Di-Upload

**File Utama Project:**
```
✅ client/ (folder frontend React)
✅ server/ (folder backend Express)
✅ shared/ (folder schema bersama)
✅ package.json & package-lock.json
✅ README.md, CONTRIBUTING.md, SETUP.md, DEPLOYMENT.md
✅ tailwind.config.ts, vite.config.ts, tsconfig.json
✅ .gitignore
✅ replit.md
```

**File Yang TIDAK Perlu Di-Upload:**
```
❌ node_modules/ (sudah di .gitignore)
❌ uploads/ (sudah di .gitignore)
❌ .replit (sudah di .gitignore)
❌ attached_assets/ (file mockup, tidak perlu)
```

### 5. Setup Tim Development

Setelah upload berhasil:

1. **Invite Tim ke Repository:**
   - Masuk ke repository
   - Klik tab "Settings"
   - Pilih "Manage access"
   - Klik "Invite a collaborator"
   - Masukkan username/email anggota tim

2. **Branch Protection (Optional):**
   - Di Settings > Branches
   - Add rule untuk main branch
   - Centang "Require pull request reviews"

### 6. Environment Setup untuk Tim

Tim development perlu:

1. **Clone Repository:**
   ```bash
   git clone https://github.com/digmasolution/semua-mampu-umrah.git
   cd semua-mampu-umrah
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Setup Database (lihat SETUP.md):**
   - PostgreSQL untuk production
   - In-memory storage untuk development

4. **Run Development:**
   ```bash
   npm run dev
   ```

### 7. Verifikasi Upload Berhasil

Cek hal berikut di GitHub:

✅ Semua file terlihat di repository  
✅ README.md tampil dengan baik di halaman utama  
✅ Structure folder sesuai: client/, server/, shared/  
✅ File package.json terbaca (dependencies terlihat)  
✅ Documentation files tersedia  

### 8. Next Steps untuk Tim

1. **Baca dokumentasi lengkap** di README.md
2. **Follow setup guide** di SETUP.md untuk environment
3. **Review code structure** dan architecture di replit.md
4. **Check contributing guidelines** di CONTRIBUTING.md
5. **Plan deployment** menggunakan DEPLOYMENT.md

---

## Troubleshooting

**Error: Permission denied**
- Pastikan repository public atau Anda punya akses
- Cek username/password GitHub

**Error: File too large**
- node_modules tidak boleh di-upload (sudah di .gitignore)
- Hapus file besar yang tidak perlu

**Error: Git not found**
- Install git di system atau gunakan GitHub web interface

---

Project siap untuk development tim! 🚀