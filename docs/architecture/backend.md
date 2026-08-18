# Backend Architecture

## Module Structure

```
backend/src/
├── main.ts                 # Bootstrap — Swagger, CORS, pipes, filters
├── app.module.ts           # Root module wiring
│
├── modules/
│   ├── auth/               # Firebase token verification
│   ├── users/              # User profiles, addresses
│   ├── restaurants/        # Restaurant CRUD, search
│   ├── menu/               # Categories, items, supplement groups
│   ├── orders/             # Order lifecycle management
│   ├── payments/           # Payment records
│   ├── notifications/      # Firebase Cloud Messaging
│   └── upload/             # Cloudinary image upload
│
├── common/
│   ├── decorators/         # @CurrentUser, @Public
│   ├── filters/            # HttpExceptionFilter (unified error format)
│   ├── interceptors/       # LoggingInterceptor, TransformInterceptor
│   ├── guards/             # RolesGuard
│   └── dto/                # PaginationDto
│
├── config/
│   ├── app.config.ts
│   ├── database.config.ts
│   ├── firebase.config.ts
│   └── cloudinary.config.ts
│
└── database/
    ├── database.module.ts  # Global Prisma module
    └── prisma.service.ts   # PrismaClient wrapper
```

## Response Format

All responses are wrapped by `TransformInterceptor`:

```json
{
  "success": true,
  "data": { ... },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

Errors use `HttpExceptionFilter`:

```json
{
  "success": false,
  "statusCode": 404,
  "message": "Restaurant not found",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "path": "/api/v1/restaurants/invalid-slug"
}
```

## Authentication Flow

```
1. Mobile app calls Firebase Auth (login/register)
2. Firebase returns ID token (JWT)
3. App sends request with: Authorization: Bearer <token>
4. FirebaseStrategy intercepts and verifies token via firebase-admin
5. If valid → getOrCreateUser() to sync DB user
6. user object attached to request.user
7. @CurrentUser() decorator extracts it in controllers
```

## API Versioning

All routes are prefixed with `/api/v1/` by default.  
Version is configurable via `API_PREFIX` env var.

## Swagger Docs

Available at `/docs` in non-production environments:

```
http://localhost:3000/docs
```
