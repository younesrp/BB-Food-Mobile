import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryClient';
import { MOCK_ACTIVE_ORDERS, MOCK_ORDER_HISTORY } from '@/lib/mock-data';

export function useOrders() {
  return useQuery({
    queryKey: queryKeys.orders.list(),
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      return [...MOCK_ACTIVE_ORDERS, ...MOCK_ORDER_HISTORY];
    },
  });
}

export function useActiveOrders() {
  return useQuery({
    queryKey: queryKeys.orders.active(),
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return MOCK_ACTIVE_ORDERS;
    },
    refetchInterval: 30000, // poll every 30s for live updates
  });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: queryKeys.orders.detail(id),
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 150));
      return MOCK_ACTIVE_ORDERS.find((o) => o.id === id) ?? null;
    },
    enabled: !!id,
    refetchInterval: 10000, // poll every 10s for tracking
  });
}
