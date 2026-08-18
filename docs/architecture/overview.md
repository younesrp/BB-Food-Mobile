# Architecture Overview

## System Design

BB Food Mobile is a monorepo containing three packages:

```
BB-Food-Mobile/
├── frontend/   React Native + Expo (iOS + Android)
├── backend/    NestJS REST API
└── shared/     TypeScript types shared across packages
```

## Architecture Decisions

### Frontend

| Decision | Choice | Reason |
|----------|--------|--------|
| Navigation | Expo Router (file-based) | Native-first, type-safe, matches Next.js mental model |
| State | Zustand | Minimal boilerplate, no Provider wrapping, fast |
| Server state | React Query (TanStack) | Caching, background refresh, optimistic updates |
| Styling | NativeWind (Tailwind CSS) | Rapid iteration, consistent design tokens |
| Storage | MMKV | 30× faster than AsyncStorage, synchronous |
| Auth | Firebase Auth | Handles OAuth, Apple Sign In, token refresh |

### Backend

| Decision | Choice | Reason |
|----------|--------|--------|
| Framework | NestJS | Opinionated structure, DI, decorators, scalable |
| ORM | Prisma | Type-safe, excellent migrations, schema-first |
| Database | PostgreSQL | Production-grade relational, PostGIS for geo |
| Auth | Firebase Admin | Verify tokens from mobile without extra infra |
| Images | Cloudinary | CDN, transforms, format optimization |
| Maps | Mapbox | Better pricing than Google Maps at scale |

## Data Flow

```
Mobile App
    │
    ▼ Firebase Auth → ID Token
    │
    ▼ axios (with Bearer token)
    │
NestJS API ─── FirebaseStrategy validates token
    │
    ▼
  PrismaService ─── PostgreSQL
    │
    ▼
Response { success, data, timestamp }
```

## Security Model

- All API routes are protected by `FirebaseAuthGuard` by default
- Public routes use `@Public()` decorator
- Firebase Admin SDK verifies tokens server-side
- Helmet adds security headers
- ThrottlerModule prevents abuse
- Input validation via `class-validator` on every DTO

## Scaling Considerations

- Backend is stateless — can scale horizontally
- React Query caches aggressively — reduces API calls
- Cloudinary CDN handles image traffic
- PostgreSQL with read replicas for heavy read workloads
- Push notifications via Firebase Cloud Messaging
