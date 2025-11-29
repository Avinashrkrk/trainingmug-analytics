/**
 * Organizations API Hooks
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  type CreateOrganizationDto,
  organizationsApi,
  type UpdateOrganizationDto,
} from '@/services/api/organizations';
import type { Organization } from '@/types/dashboard';

export const useOrganizations = () => {
  return useQuery<Organization[]>({
    queryKey: ['organizations'],
    queryFn: () => organizationsApi.getAll(),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useOrganization = (id: string) => {
  return useQuery<Organization>({
    queryKey: ['organizations', id],
    queryFn: () => organizationsApi.getById(id),
    enabled: !!id,
  });
};

export const useCreateOrganization = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateOrganizationDto) => organizationsApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
};

export const useUpdateOrganization = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateOrganizationDto }) =>
      organizationsApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      queryClient.invalidateQueries({ queryKey: ['organizations', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
};

export const useDeleteOrganization = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => organizationsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
};
