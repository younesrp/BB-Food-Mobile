import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { DriverService } from '../services/driver.service';
import { useDriverStore } from '@/store/driver.store';
import type { OrderStatus } from '../types';

export const DRIVER_QUERY_KEYS = {
  availableOrders: ['driver', 'orders', 'available'] as const,
  orderHistory: ['driver', 'orders', 'history'] as const,
  earnings: ['driver', 'earnings'] as const,
  earningHistory: ['driver', 'earnings', 'history'] as const,
};

export function useAvailableOrders(enabled = true) {
  return useQuery({
    queryKey: DRIVER_QUERY_KEYS.availableOrders,
    queryFn: DriverService.getAvailableOrders,
    enabled,
    refetchInterval: 15_000, // Poll every 15s for new orders
    staleTime: 10_000,
  });
}

export function useAcceptOrder() {
  const qc = useQueryClient();
  const { setActiveOrder, setIncomingOrder } = useDriverStore();

  return useMutation({
    mutationFn: (orderId: string) => DriverService.acceptOrder(orderId),
    onSuccess: (order) => {
      setActiveOrder(order);
      setIncomingOrder(null);
      qc.invalidateQueries({ queryKey: DRIVER_QUERY_KEYS.availableOrders });
    },
  });
}

export function useRejectOrder() {
  const qc = useQueryClient();
  const { setIncomingOrder } = useDriverStore();

  return useMutation({
    mutationFn: (orderId: string) => DriverService.rejectOrder(orderId),
    onSuccess: () => {
      setIncomingOrder(null);
      qc.invalidateQueries({ queryKey: DRIVER_QUERY_KEYS.availableOrders });
    },
  });
}

export function useUpdateOrderStatus() {
  const qc = useQueryClient();
  const { activeOrder, setActiveOrder, addToTodayEarnings } = useDriverStore();

  return useMutation({
    mutationFn: ({ orderId, status }: { orderId: string; status: OrderStatus }) =>
      DriverService.updateOrderStatus(orderId, status),
    onSuccess: (updated) => {
      if (updated.status === 'DELIVERED') {
        addToTodayEarnings(updated.driverEarning);
        setActiveOrder(null);
        qc.invalidateQueries({ queryKey: DRIVER_QUERY_KEYS.orderHistory });
        qc.invalidateQueries({ queryKey: DRIVER_QUERY_KEYS.earnings });
      } else {
        setActiveOrder(updated);
      }
    },
  });
}

export function useOrderHistory() {
  return useQuery({
    queryKey: DRIVER_QUERY_KEYS.orderHistory,
    queryFn: DriverService.getOrderHistory,
    staleTime: 60_000,
  });
}

export function useDriverEarnings() {
  return useQuery({
    queryKey: DRIVER_QUERY_KEYS.earnings,
    queryFn: DriverService.getEarnings,
    staleTime: 60_000,
  });
}

export function useEarningHistory() {
  return useQuery({
    queryKey: DRIVER_QUERY_KEYS.earningHistory,
    queryFn: DriverService.getEarningHistory,
    staleTime: 60_000,
  });
}
