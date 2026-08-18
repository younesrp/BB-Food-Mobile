# API Reference

## Base URL

```
Production:   https://api.bbfood.com/api/v1
Development:  http://localhost:3000/api/v1
```

## Authentication

All protected endpoints require a Firebase ID token in the Authorization header:

```
Authorization: Bearer <firebase-id-token>
```

Public endpoints are marked with 🔓.

---

## Endpoints

### Auth
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/auth/me` | 🔒 | Get current user |

### Users
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/users/me` | 🔒 | Get own profile |
| PATCH | `/users/me` | 🔒 | Update own profile |
| GET | `/users/me/addresses` | 🔒 | Get own addresses |

### Restaurants
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/restaurants` | 🔓 | List restaurants (filterable) |
| GET | `/restaurants/:slug` | 🔓 | Get restaurant with full menu |
| POST | `/restaurants` | 🔒 | Create restaurant |
| PATCH | `/restaurants/:id` | 🔒 | Update restaurant |
| DELETE | `/restaurants/:id` | 🔒 | Deactivate restaurant |

### Menu
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/restaurants/:id/menu/categories` | 🔓 | Get categories |
| POST | `/restaurants/:id/menu/categories` | 🔒 | Create category |
| GET | `/restaurants/:id/menu/items` | 🔓 | Get items (optional categoryId query) |
| GET | `/restaurants/:id/menu/items/:itemId` | 🔓 | Get single item with supplements |
| POST | `/restaurants/:id/menu/items` | 🔒 | Create item |
| PATCH | `/restaurants/:id/menu/items/:itemId` | 🔒 | Update item |
| DELETE | `/restaurants/:id/menu/items/:itemId` | 🔒 | Remove item |

### Orders
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/orders` | 🔒 | Place new order |
| GET | `/orders` | 🔒 | Get own order history |
| GET | `/orders/:id` | 🔒 | Get order details |
| PATCH | `/orders/:id/status` | 🔒 | Update order status |
| PATCH | `/orders/:id/cancel` | 🔒 | Cancel order |

### Upload
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/upload/image` | 🔒 | Upload image to Cloudinary |
| DELETE | `/upload/image/:publicId` | 🔒 | Delete image from Cloudinary |

---

## Query Parameters

### GET /restaurants

| Param | Type | Description |
|-------|------|-------------|
| `search` | string | Search by name or cuisine |
| `city` | string | Filter by city |
| `isOpen` | boolean | Show only open restaurants |
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 20) |

---

## Swagger UI

Full interactive documentation:  
`http://localhost:3000/docs` (development only)
