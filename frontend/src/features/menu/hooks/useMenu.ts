import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryClient';
import { MOCK_MENU_ITEMS } from '@/lib/mock-data';

export function useMenuItems(restaurantId: string) {
  return useQuery({
    queryKey: queryKeys.menu.byRestaurant(restaurantId),
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return MOCK_MENU_ITEMS.filter((m) => m.restaurantId === restaurantId);
    },
    enabled: !!restaurantId,
  });
}

export function useMenuItem(itemId: string) {
  return useQuery({
    queryKey: queryKeys.menu.item(itemId),
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 100));
      return MOCK_MENU_ITEMS.find((m) => m.id === itemId) ?? null;
    },
    enabled: !!itemId,
  });
}
