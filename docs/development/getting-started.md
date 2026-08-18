# Getting Started

## Prerequisites

| Tool | Version | Install |
|------|---------|---------|
| Node.js | >= 20.0.0 | [nodejs.org](https://nodejs.org) |
| npm | >= 10.0.0 | Included with Node |
| PostgreSQL | >= 15 | [postgresql.org](https://postgresql.org) |
| Expo CLI | latest | `npm install -g expo-cli` |
| Android Studio | latest | For Android emulator |
| Xcode | >= 15 | macOS only, for iOS simulator |

## 1. Clone and Install

```bash
git clone <your-repo-url> BB-Food-Mobile
cd BB-Food-Mobile
npm install
```

## 2. Configure Environment

### Backend
```bash
cp backend/.env.example backend/.env
```
Edit `backend/.env`:
- Set `DATABASE_URL` to your PostgreSQL connection string
- Add Firebase Admin SDK credentials
- Add Cloudinary credentials

### Frontend
```bash
cp frontend/.env.example frontend/.env
```
Edit `frontend/.env`:
- Add Firebase Web SDK config
- Add Mapbox public token

## 3. Database Setup

```bash
# Run migrations
npm run db:migrate

# Seed with sample data
npm run db:seed
```

## 4. Start Development

```bash
# Terminal 1 — Backend API (port 3000)
npm run dev:backend

# Terminal 2 — Expo dev server
npm run dev:frontend
```

## 5. Open on Device

- **iOS Simulator**: Press `i` in Expo terminal
- **Android Emulator**: Press `a` in Expo terminal
- **Physical device**: Scan QR code with Expo Go app

## Useful Commands

```bash
# View database with Prisma Studio
npm run db:studio

# Type check everything
npm run typecheck

# Lint everything
npm run lint

# Run tests
npm run test
```

## API Documentation

After starting the backend, Swagger UI is available at:
```
http://localhost:3000/docs
```
