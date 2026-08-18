# Code Conventions

## Naming Conventions

| Context | Convention | Example |
|---------|------------|---------|
| Files (components) | PascalCase | `RestaurantCard.tsx` |
| Files (utilities) | camelCase | `formatPrice.ts` |
| Files (hooks) | `use` prefix camelCase | `useOrderHistory.ts` |
| Variables | camelCase | `restaurantList` |
| Constants | SCREAMING_SNAKE_CASE | `API_URL` |
| Types/Interfaces | PascalCase | `OrderDetail` |
| Enums | PascalCase | `OrderStatus.PENDING` |
| CSS classes (NativeWind) | kebab-case | `bg-brand-red` |

## Component Structure

```tsx
// 1. Imports (external → internal → types)
import { View, Text } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { formatPrice } from '@/utils';
import type { MenuItemSummary } from '../types';

// 2. Types
interface Props {
  item: MenuItemSummary;
  onAdd: (item: MenuItemSummary) => void;
}

// 3. Component (named export preferred)
export function MenuItemCard({ item, onAdd }: Props) {
  // 4. Hooks
  // 5. Derived state
  // 6. Handlers
  // 7. Render
  return (
    <View>
      <Text>{item.name}</Text>
    </View>
  );
}
```

## React Query Patterns

```ts
// hooks/useRestaurants.ts
export function useRestaurants(filters?: RestaurantFilters) {
  return useQuery({
    queryKey: queryKeys.restaurants.list(filters),
    queryFn: () => restaurantService.getAll(filters),
  });
}

// hooks/usePlaceOrder.ts
export function usePlaceOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: orderService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all() });
    },
  });
}
```

## Git Flow

```
main         — production releases
develop      — integration branch
feature/*    — new features
fix/*        — bug fixes
chore/*      — tooling, dependencies
```

## Commit Messages

Follow Conventional Commits:

```
feat(orders): add real-time order tracking screen
fix(cart): prevent duplicate items from different restaurants
chore(deps): upgrade react-query to v5
docs(api): add restaurant endpoints reference
```
