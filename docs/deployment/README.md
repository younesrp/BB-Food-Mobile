# Deployment Guide

## Backend (NestJS)

### Recommended Platforms
- **Railway** — simple, PostgreSQL add-on included
- **Render** — free tier available, auto-deploys from Git
- **Heroku** — mature, easy PostgreSQL
- **VPS (Hetzner/DigitalOcean)** — full control, lower cost

### Production Steps

```bash
# 1. Set all environment variables (see .env.example)

# 2. Install dependencies
npm install --workspace=backend --omit=dev

# 3. Generate Prisma client
npm run db:generate --workspace=backend

# 4. Run migrations
npm run db:migrate:prod --workspace=backend

# 5. Build
npm run build --workspace=backend

# 6. Start
npm start --workspace=backend
```

### Required Environment Variables (Production)

```
NODE_ENV=production
DATABASE_URL=postgresql://...
FIREBASE_PROJECT_ID=...
FIREBASE_CLIENT_EMAIL=...
FIREBASE_PRIVATE_KEY=...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
JWT_SECRET=<32+ random chars>
CORS_ORIGINS=https://your-domain.com
```

---

## Frontend (Expo)

### Build Options

**Option 1: EAS Build (recommended)**

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure project
eas init

# Build for both platforms
eas build --platform all

# Submit to stores
eas submit
```

**Option 2: Local Build**

```bash
# Android APK
cd frontend
npx expo run:android --variant release

# iOS (macOS only)
npx expo run:ios --configuration Release
```

### Environment Variables for Production

Create `frontend/.env.production`:
```
EXPO_PUBLIC_API_URL=https://api.yourdomain.com/api/v1
EXPO_PUBLIC_FIREBASE_API_KEY=...
EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN=...
```

---

## Database (PostgreSQL)

### Recommended Providers
- **Supabase** — free tier, built-in dashboard
- **Neon** — serverless PostgreSQL, generous free tier
- **Railway** — simple, co-located with backend
- **AWS RDS** — enterprise-grade

### Backup Strategy (Production)

```bash
# Daily automated backup (add to cron)
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d).sql
```

---

## CI/CD

### GitHub Actions Example

```yaml
name: Deploy Backend
on:
  push:
    branches: [main]
    paths: ['backend/**']

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: npm install
      - run: npm run build --workspace=backend
      - run: npm run db:migrate:prod --workspace=backend
        env:
          DATABASE_URL: ${{ secrets.DATABASE_URL }}
      # Add your deployment step here
```
