# Panduan Kontribusi - SemuaMampuUmrah

## 🚀 Setup Development Environment

### 1. Clone & Setup
```bash
git clone <repository-url>
cd semua-mampu-umrah
npm install
npm run dev
```

### 2. Struktur Branch
- `main` - Production ready code
- `develop` - Development branch
- `feature/[nama-fitur]` - Feature branches
- `bugfix/[nama-bug]` - Bug fix branches

## 📝 Coding Standards

### TypeScript & React
```typescript
// ✅ Good - Type safety dan error handling
const [user, setUser] = useState<User | null>(null);

if (!user) {
  return <LoadingSpinner />;
}

// ✅ Good - Data testid untuk testing
<Button data-testid="button-submit">Submit</Button>

// ✅ Good - Null safety
const savings = user.totalSavings || 0;
```

### API Routes
```typescript
// ✅ Good - Proper error handling
try {
  const result = await storage.getUser(id);
  res.json(result);
} catch (error) {
  res.status(500).json({ message: "Internal server error" });
}

// ✅ Good - Validation dengan Zod
const validatedData = insertTransactionSchema.parse(req.body);
```

### CSS & Styling
```css
/* ✅ Good - Islamic theme colors */
:root {
  --islamic-green: hsl(134, 49%, 36%);
  --islamic-light: hsl(134, 49%, 96%);
}

/* ✅ Good - Mobile-first responsive */
@media (min-width: 768px) {
  .container { max-width: 400px; }
}
```

## 🧪 Testing Checklist

### Manual Testing Flow
- [ ] Dashboard loads dengan data yang benar
- [ ] Progress bar menampilkan persentase yang akurat
- [ ] Deposit flow: pilih nominal → lanjutkan → lihat instruksi
- [ ] Copy functionality bekerja (nominal & nomor rekening)
- [ ] Upload gambar dengan preview yang benar
- [ ] Riwayat transaksi menampilkan status dengan benar
- [ ] Navigation antar screen lancar
- [ ] Mobile responsive di berbagai ukuran layar

### Data Testing
```javascript
// Demo user untuk testing
{
  id: "demo-user-1",
  username: "ahmad.fauzi", 
  memberNumber: "12345",
  totalSavings: 8750000,
  targetAmount: 25000000
}
```

## 🔄 Git Workflow

### 1. Create Feature Branch
```bash
git checkout develop
git pull origin develop
git checkout -b feature/nama-fitur
```

### 2. Commit Messages
```bash
# Format: type(scope): description
feat(dashboard): tambah progress bar animasi
fix(upload): perbaiki validasi file size
docs(readme): update setup instructions
refactor(api): reorganize transaction endpoints
```

### 3. Pull Request Template
```markdown
## 📋 Deskripsi
Jelaskan fitur/bug fix yang dikerjakan

## 🧪 Testing
- [ ] Manual testing sudah dilakukan
- [ ] Semua screen masih berfungsi normal
- [ ] Mobile responsive dicek

## 📸 Screenshots
Tambahkan screenshot jika ada perubahan UI

## 🔗 Related Issues
Closes #123
```

## 🚨 Common Issues & Solutions

### Issue: Server crash dengan "express is not defined"
```typescript
// Solution: Import express
import express from "express";
```

### Issue: TypeScript error "possibly null"
```typescript
// Solution: Null safety
const amount = user.totalSavings || 0;
```

### Issue: File upload tidak bekerja
```bash
# Solution: Pastikan folder uploads ada
mkdir uploads
```

### Issue: CORS error di production
```typescript
// Solution: Configure CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));
```

## 📦 Adding New Features

### 1. New Screen/Page
```typescript
// 1. Create component di client/src/pages/
export default function NewScreen() {
  return <div>New Screen</div>;
}

// 2. Add route di App.tsx
<Route path="/new-screen" component={NewScreen} />

// 3. Add navigation
<Link href="/new-screen">Go to New Screen</Link>
```

### 2. New API Endpoint
```typescript
// 1. Add to server/routes.ts
app.get("/api/new-endpoint", async (req, res) => {
  // implementation
});

// 2. Add to frontend with React Query
const { data } = useQuery({
  queryKey: ["/api/new-endpoint"]
});
```

### 3. Database Schema Changes
```typescript
// 1. Update shared/schema.ts
export const newTable = pgTable("new_table", {
  id: varchar("id").primaryKey(),
  // fields...
});

// 2. Update storage interface
interface IStorage {
  getNewData(): Promise<NewData[]>;
}
```

## 🎨 UI/UX Guidelines

### Islamic Design Principles
- Gunakan warna hijau sebagai primary color
- Hindari gambar yang tidak sesuai dengan nilai Islam
- Prioritaskan kemudahan penggunaan untuk semua kalangan
- Text harus jelas dan mudah dibaca

### Mobile-First Design
- Design untuk layar 375px terlebih dahulu
- Touch targets minimum 44px
- Navigasi thumb-friendly
- Loading states yang jelas

### Typography
- Font sizes: 12px (small), 14px (base), 16px (lg), 20px (xl)
- Line heights: 1.4 untuk body text
- Font weights: 400 (normal), 600 (semibold), 700 (bold)

## 🆘 Getting Help

### Discord/Slack Channels
- `#development` - General development questions
- `#ui-ux` - Design related questions  
- `#bug-reports` - Report bugs here

### Documentation
- [React Query Docs](https://tanstack.com/query/latest)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)

### Code Review Process
1. Self-review checklist sebelum submit PR
2. Request review dari minimum 1 developer
3. Respond to feedback dalam 24 jam
4. Merge setelah approval dari reviewer

---

**Happy Coding!** 🚀 Mari kita bangun aplikasi yang bermanfaat untuk umat Islam di seluruh dunia.