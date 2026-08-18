// Feature-level React Query hooks for restaurants

import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryClient';
import { MOCK_RESTAURANTS } from '@/lib/mock-data';

export function useRestaurants(filters?: { cuisine?: string; city?: string; isOpen?: boolean }) {
  return useQuery({
    queryKey: queryKeys.restaurants.list(filters),
    queryFn: async () => {
      // TODO: replace with real API call: api.get('/restaurants', { params: filters })
      await new Promise((r) => setTimeout(r, 300)); // simulate network
      let results = MOCK_RESTAURANTS;
      if (filters?.isOpen !== undefined) {
        results = results.filter((r) => r.isOpen === filters.isOpen);
      }
      return results;
    },
  });
}

export function useRestaurant(id: string) {
  return useQuery({
    queryKey: queryKeys.restaurants.detail(id),
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return MOCK_RESTAURANTS.find((r) => r.id === id) ?? null;
    },
    enabled: !!id,
  });
}
