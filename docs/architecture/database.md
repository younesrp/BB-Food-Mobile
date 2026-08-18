# Database Schema

## Entity Relationship Overview

```
User ─────────────────── Address (1:N)
User ─────────────────── Order (1:N)
User ─────────────────── RestaurantOwner (1:N)
User ─────────────────── Review (1:N)
User ─────────────────── DeviceToken (1:N)

Restaurant ───────────── MenuCategory (1:N)
Restaurant ───────────── MenuItem (1:N)
Restaurant ───────────── Order (1:N)
Restaurant ───────────── Review (1:N)
Restaurant ───────────── RestaurantTable (1:N)
Restaurant ───────────── RestaurantOwner (1:N)

MenuCategory ─────────── MenuItem (1:N)
MenuItem ─────────────── SupplementGroup (1:N)
SupplementGroup ──────── SupplementOption (1:N)
MenuItem ─────────────── OrderItem (1:N)

Order ────────────────── OrderItem (1:N)
Order ────────────────── Payment (1:1)
Order ────────────────── OrderStatusHistory (1:N)
```

## Key Design Decisions

### Order Items snapshot
`OrderItem.name` and `OrderItem.unitPrice` store a **snapshot** of the menu item at time of order. This prevents retroactive price changes from affecting historical orders.

### Supplement storage
`OrderItem.supplements` is stored as JSON — a snapshot of selected options at order time. This allows freedom to change supplement structure in the future without breaking old orders.

### Soft deletes
Restaurants, categories, and menu items use `isActive/isAvailable` flags instead of hard deletes. This preserves order history integrity.

### Restaurant.slug
Unique human-readable identifier used in mobile deep links:  
`bbfood://restaurant/bb-food-paris-15`

## PostgreSQL Indexes (to add in migrations)

```sql
CREATE INDEX idx_restaurants_city ON restaurants(city);
CREATE INDEX idx_restaurants_location ON restaurants USING GIST (point(longitude, latitude));
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_restaurant_id ON orders(restaurant_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_menu_items_restaurant_id ON menu_items(restaurant_id);
```
