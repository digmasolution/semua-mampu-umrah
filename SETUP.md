# Setup Guide - SemuaMampuUmrah

## 🏁 Quick Start (5 Menit)

### 1. Clone Repository
```bash
git clone https://github.com/your-username/semua-mampu-umrah.git
cd semua-mampu-umrah
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Jalankan Aplikasi
```bash
npm run dev
```

Buka browser ke `http://localhost:5000` - Aplikasi siap digunakan!

## 📋 Requirements

### Minimum System Requirements
- **Node.js**: 18+ (Recommended: 20+)
- **NPM**: 8+ atau Yarn 1.22+
- **RAM**: 2GB minimum
- **Disk**: 500MB free space

### Check Versi
```bash
node --version   # Should be 18+
npm --version    # Should be 8+
```

## 🛠️ Development Setup

### 1. Setup IDE (VS Code Recommended)
```bash
# Install VS Code extensions
code --install-extension bradlc.vscode-tailwindcss
code --install-extension ms-vscode.vscode-typescript-next
code --install-extension esbenp.prettier-vscode
```

### 2. Configure Git
```bash
git config user.name "Your Name"
git config user.email "your.email@example.com"

# Setup Git hooks (optional)
npm install husky --save-dev
npx husky init
```

### 3. Environment Setup
```bash
# Copy environment template
cp .env.example .env

# Edit dengan database URL Anda (optional untuk development)
# DATABASE_URL=postgresql://localhost:5432/semua_mampu_umrah
```

## 🔧 Development Tools

### Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Check code quality
npm run format   # Format code dengan Prettier
```

### Database Commands (Jika menggunakan PostgreSQL)
```bash
npm run db:generate   # Generate migration files
npm run db:push      # Push schema ke database
npm run db:studio    # Open database studio
```

## 📁 Project Structure Walkthrough

```
semua-mampu-umrah/
├── client/src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── success-modal.tsx
│   │   └── loading-overlay.tsx
│   ├── pages/              # Main application screens
│   │   ├── dashboard.tsx   # ✅ Screen 1: Dashboard
│   │   ├── deposit.tsx     # ✅ Screen 2: Pilih jumlah
│   │   ├── payment.tsx     # ✅ Screen 3: Instruksi bayar
│   │   ├── upload.tsx      # ✅ Screen 4: Upload bukti
│   │   └── history.tsx     # Riwayat transaksi
│   ├── lib/                # Utilities & configurations
│   │   ├── utils.ts        # Helper functions
│   │   └── queryClient.ts  # React Query setup
│   └── hooks/              # Custom React hooks
├── server/
│   ├── index.ts           # Express server setup
│   ├── routes.ts          # API endpoints
│   ├── storage.ts         # Data layer & demo data
│   └── vite.ts           # Vite integration
├── shared/
│   └── schema.ts         # Shared TypeScript types
└── uploads/              # File storage directory
```

## 🎯 Key Development Concepts

### 1. Data Flow
```
Frontend (React) → API Routes → Storage Layer → In-Memory Data
```

### 2. State Management
- **React Query**: Server state & caching
- **useState**: Local component state
- **sessionStorage**: Temporary data between screens

### 3. Styling System
- **Tailwind CSS**: Utility-first CSS
- **CSS Variables**: Islamic theme colors
- **Mobile-first**: Responsive design

### 4. Type Safety
- **TypeScript**: Type checking
- **Zod**: Runtime validation
- **Shared schemas**: Frontend & backend consistency

## 🧪 Testing Your Setup

### Manual Test Checklist
1. **Dashboard loads**: ✅ Lihat user info dan progress bar
2. **Navigation works**: ✅ Klik "Tabung Sekarang"
3. **Amount selection**: ✅ Pilih Rp 100.000
4. **Payment instructions**: ✅ Copy nominal berhasil
5. **File upload**: ✅ Upload gambar test
6. **Transaction history**: ✅ Lihat riwayat

### Test Data Available
- **User**: Ahmad Fauzi (Member #12345)
- **Savings**: Rp 8.750.000 / Rp 25.000.000
- **Sample transactions**: 3 transaksi dengan status berbeda

## 🐛 Common Setup Issues

### Issue: "npm install" gagal
```bash
# Solution 1: Clear cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install

# Solution 2: Use different registry
npm install --registry https://registry.npmjs.org/
```

### Issue: Port 5000 sudah digunakan
```bash
# Check apa yang menggunakan port 5000
lsof -i :5000

# Kill process yang menggunakan port
kill -9 <PID>

# Atau ganti port di server/index.ts
const PORT = process.env.PORT || 3000;
```

### Issue: TypeScript errors
```bash
# Check TypeScript version
npx tsc --version

# Rebuild TypeScript
npx tsc --noEmit
```

### Issue: Tailwind CSS tidak load
```bash
# Restart development server
npm run dev

# Check browser console untuk CSS errors
```

## 🔄 Git Workflow untuk Tim

### Branch Strategy
```bash
# Main branches
main        # Production ready
develop     # Development branch

# Feature branches
feature/dashboard-improvement
feature/payment-flow-update
bugfix/upload-validation
```

### Daily Workflow
```bash
# Mulai hari - sync dengan remote
git checkout develop
git pull origin develop

# Buat feature branch
git checkout -b feature/your-feature-name

# Work, commit, push
git add .
git commit -m "feat: your changes"
git push origin feature/your-feature-name

# Create Pull Request di GitHub
```

## 📚 Learning Resources

### React & TypeScript
- [React Docs](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Query Guide](https://tanstack.com/query/latest)

### UI & Styling
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [Lucide Icons](https://lucide.dev/)

### Backend
- [Express.js Guide](https://expressjs.com/)
- [Drizzle ORM Docs](https://orm.drizzle.team/)
- [Zod Validation](https://zod.dev/)

## 🆘 Getting Help

### 1. Cek Documentation
- README.md - Overview & quick start
- CONTRIBUTING.md - Coding standards
- DEPLOYMENT.md - Production deployment

### 2. Debug Steps
```bash
# Check console errors
- Browser DevTools → Console
- Terminal untuk server errors

# Check network requests
- Browser DevTools → Network tab

# Check file permissions
ls -la uploads/
```

### 3. Contact Team
- GitHub Issues untuk bug reports
- Discord/Slack untuk quick questions
- Pull Request untuk code review

---

**Happy Development!** Selamat coding dan semoga aplikasi SemuaMampuUmrah bermanfaat untuk umat! 🚀