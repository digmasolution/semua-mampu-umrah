# Deployment Guide - SemuaMampuUmrah

## 🚀 Quick Deploy Options

### Option 1: Replit Deployment (Recommended)
```bash
# Push ke GitHub dulu
git add .
git commit -m "feat: initial commit"
git push origin main

# Deploy di Replit
1. Import dari GitHub
2. Klik tombol "Deploy" 
3. App otomatis live dengan domain .replit.app
```

### Option 2: Vercel (Frontend + Serverless)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Set environment variables di dashboard Vercel
DATABASE_URL=your_postgresql_url
```

### Option 3: Railway (Full Stack)
```bash
# Connect GitHub repository ke Railway
# Set environment variables:
PORT=5000
NODE_ENV=production
DATABASE_URL=postgresql://...
```

## 🗄️ Database Setup

### PostgreSQL Production
```sql
-- Create tables (auto-generated dari Drizzle schema)
CREATE TABLE users (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  member_number TEXT NOT NULL,
  total_savings INTEGER DEFAULT 0,
  target_amount INTEGER DEFAULT 25000000
);

CREATE TABLE transactions (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id VARCHAR NOT NULL,
  amount INTEGER NOT NULL,
  unique_code INTEGER NOT NULL,
  total_transfer INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  receipt_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  verified_at TIMESTAMP
);
```

### Database Providers
- **Neon** (Recommended) - Free tier 512MB
- **Supabase** - Free tier 500MB
- **PlanetScale** - Free tier 1GB
- **ElephantSQL** - Free tier 20MB

## 🔧 Environment Configuration

### Production .env
```env
# Database
DATABASE_URL=postgresql://username:password@host:port/database

# Server
NODE_ENV=production
PORT=5000

# Optional - untuk custom domain
FRONTEND_URL=https://yourdomain.com

# File Upload (production)
MAX_FILE_SIZE=5242880
UPLOAD_DIR=uploads
```

### Staging .env
```env
DATABASE_URL=postgresql://staging_db_url
NODE_ENV=staging
PORT=5000
```

## 📦 Production Build

### Build Commands
```bash
# Install dependencies
npm ci

# Build frontend
npm run build

# Start production server
npm start
```

### Package.json Scripts
Pastikan ada script ini:
```json
{
  "scripts": {
    "build": "vite build",
    "start": "NODE_ENV=production tsx server/index.ts",
    "dev": "NODE_ENV=development tsx server/index.ts"
  }
}
```

## 🔒 Security Checklist

### Production Security
- [ ] Environment variables tidak di-commit ke Git
- [ ] File upload validation (type, size)
- [ ] Rate limiting untuk API endpoints
- [ ] HTTPS enabled (auto di most platforms)
- [ ] Database connection pooling
- [ ] Error messages tidak expose sensitive data

### Optional Enhancements
```typescript
// Rate limiting
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

## 📊 Monitoring & Analytics

### Basic Monitoring
```javascript
// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});
```

### Error Tracking (Optional)
- **Sentry** - Error tracking dan performance
- **LogRocket** - Session replay
- **Google Analytics** - User analytics

## 🚦 CI/CD Pipeline

### GitHub Actions (Optional)
```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - run: npm test
      # Deploy steps here
```

## 🧪 Production Testing

### Pre-deployment Checklist
- [ ] All API endpoints working
- [ ] File upload working dengan size limits
- [ ] Database queries optimal
- [ ] Mobile responsive
- [ ] Loading states working
- [ ] Error handling proper

### Load Testing (Optional)
```bash
# Install artillery
npm i -g artillery

# Test API endpoints
artillery quick --count 10 --num 50 https://yourapp.com/api/user
```

## 📱 PWA Setup (Optional)

### Manifest.json
```json
{
  "name": "SemuaMampuUmrah",
  "short_name": "SamuUmrah",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#22c55e",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

## 🔄 Database Migration

### From Development to Production
```bash
# Generate migration files
npm run generate

# Push schema ke production database
npm run push

# Seed initial data (optional)
npm run seed
```

## 🆘 Troubleshooting

### Common Issues

**Issue**: Build fails
```bash
# Solution: Clear cache
rm -rf node_modules package-lock.json
npm install
```

**Issue**: Database connection fails
```bash
# Check environment variables
echo $DATABASE_URL

# Test connection
psql $DATABASE_URL -c "SELECT 1"
```

**Issue**: File uploads not working
```bash
# Check directory permissions
ls -la uploads/
chmod 755 uploads/
```

### Logs Monitoring
```bash
# View application logs
heroku logs --tail  # untuk Heroku
railway logs        # untuk Railway
```

---

**Ready to Deploy!** 🚀 Ikuti checklist di atas dan aplikasi Anda siap production.