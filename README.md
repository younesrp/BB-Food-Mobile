# BB Food Mobile

> A premium mobile-first food ordering platform built with React Native, Expo, NestJS, and PostgreSQL.

---

## Project Structure

```
BB-Food-Mobile/
├── frontend/       # React Native · Expo · NativeWind · Zustand · React Query
├── backend/        # NestJS · PostgreSQL · Prisma · Firebase Auth · Cloudinary
├── shared/         # Shared TypeScript types, constants, validation schemas
└── docs/           # Architecture, API reference, deployment guides
```

## Tech Stack

### Frontend
| Tech | Purpose |
|------|---------|
| React Native + Expo | Cross-platform mobile (iOS + Android) |
| Expo Router | File-based navigation |
| NativeWind (Tailwind CSS) | Utility-first styling |
| Zustand | Lightweight global state management |
| React Query (TanStack) | Server-state, caching, sync |
| Firebase Auth | Authentication (email, Google, Apple) |
| Mapbox | Restaurant maps and delivery tracking |

### Backend
| Tech | Purpose |
|------|---------|
| NestJS | Scalable Node.js framework |
| PostgreSQL | Primary relational database |
| Prisma | Type-safe ORM |
| Firebase Admin | Token verification |
| Cloudinary | Image storage and transformation |
| Mapbox API | Geocoding and routing |

---

## Quick Start

### Prerequisites
- Node.js >= 20
- PostgreSQL database
- Firebase project
- Cloudinary account

### 1. Clone and install
```bash
git clone <repo>
cd BB-Food-Mobile
npm install
```

### 2. Configure environment
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 3. Database setup
```bash
npm run db:migrate
npm run db:seed
```

### 4. Run
```bash
# Backend (port 3000)
npm run dev:backend

# Frontend (Expo dev server)
npm run dev:frontend
```

---

## Documentation

See [`docs/`](./docs/README.md) for full architecture, API reference, and deployment guides.

---

## License

Private — All rights reserved © BB Food
