/**
 * Dashboard API Hooks
 */

import { useQuery } from '@tanstack/react-query';

import { dashboardApi } from '@/services/api/dashboard';
import type { DashboardStats, SalesData } from '@/types/dashboard';

export const useDashboardStats = () => {
  return useQuery<DashboardStats>({
    queryKey: ['dashboard', 'stats'],
    queryFn: () => dashboardApi.getStats(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1, // Only retry once
    retryDelay: 1000,
  });
};

export const useSalesData = () => {
  return useQuery<SalesData[]>({
    queryKey: ['dashboard', 'sales'],
    queryFn: () => dashboardApi.getSalesData(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1, // Only retry once
    retryDelay: 1000,
  });
};
