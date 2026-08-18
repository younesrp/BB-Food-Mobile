import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 2,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
});

// Query key factories
export const queryKeys = {
  restaurants: {
    all: ['restaurants'] as const,
    list: (filters?: Record<string, unknown>) => ['restaurants', 'list', filters] as const,
    detail: (id: string) => ['restaurants', 'detail', id] as const,
  },
  menu: {
    all: ['menu'] as const,
    byRestaurant: (restaurantId: string) => ['menu', restaurantId] as const,
    item: (itemId: string) => ['menu', 'item', itemId] as const,
  },
  orders: {
    all: ['orders'] as const,
    list: () => ['orders', 'list'] as const,
    detail: (id: string) => ['orders', 'detail', id] as const,
    active: () => ['orders', 'active'] as const,
  },
  user: {
    profile: () => ['user', 'profile'] as const,
    addresses: () => ['user', 'addresses'] as const,
    favorites: () => ['user', 'favorites'] as const,
  },
} as const;
