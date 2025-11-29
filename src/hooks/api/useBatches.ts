/**
 * Batches API Hooks
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { batchesApi, type CreateBatchDto, type UpdateBatchDto } from '@/services/api/batches';
import type { Batch } from '@/types/dashboard';

export const useBatches = () => {
  return useQuery<Batch[]>({
    queryKey: ['batches'],
    queryFn: () => batchesApi.getAll(),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useBatch = (id: string) => {
  return useQuery<Batch>({
    queryKey: ['batches', id],
    queryFn: () => batchesApi.getById(id),
    enabled: !!id,
  });
};

export const useBatchesByOrganization = (orgId: string) => {
  return useQuery<Batch[]>({
    queryKey: ['batches', 'organization', orgId],
    queryFn: () => batchesApi.getByOrganization(orgId),
    enabled: !!orgId,
    staleTime: 2 * 60 * 1000,
  });
};

export const useCreateBatch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateBatchDto) => batchesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['batches'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
};

export const useUpdateBatch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateBatchDto }) => batchesApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['batches'] });
      queryClient.invalidateQueries({ queryKey: ['batches', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
};

export const useDeleteBatch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => batchesApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['batches'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
};
