/**
 * Users API Hooks
 */

import { useQuery } from '@tanstack/react-query';

import { type UserAnalytics, usersApi } from '@/services/api/users';
import type { Student } from '@/types/dashboard';

export const useUsers = () => {
  return useQuery<Student[]>({
    queryKey: ['users'],
    queryFn: () => usersApi.getAll(),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useUser = (id: string) => {
  return useQuery<Student>({
    queryKey: ['users', id],
    queryFn: () => usersApi.getById(id),
    enabled: !!id,
  });
};

export const useActiveUsers = () => {
  return useQuery<Student[]>({
    queryKey: ['users', 'active'],
    queryFn: () => usersApi.getActive(),
    staleTime: 2 * 60 * 1000,
  });
};

export const useInactiveUsers = () => {
  return useQuery<Student[]>({
    queryKey: ['users', 'inactive'],
    queryFn: () => usersApi.getInactive(),
    staleTime: 2 * 60 * 1000,
  });
};

export const useUserAnalytics = () => {
  return useQuery<UserAnalytics>({
    queryKey: ['users', 'analytics'],
    queryFn: () => usersApi.getAnalytics(),
    staleTime: 2 * 60 * 1000,
  });
};
