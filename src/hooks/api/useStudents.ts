/**
 * Students API Hooks
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { type CreateStudentDto, studentsApi, type UpdateStudentDto } from '@/services/api/students';
import type { Student } from '@/types/dashboard';

export const useStudents = () => {
  return useQuery<Student[]>({
    queryKey: ['students'],
    queryFn: () => studentsApi.getAll(),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useStudent = (id: string) => {
  return useQuery<Student>({
    queryKey: ['students', id],
    queryFn: () => studentsApi.getById(id),
    enabled: !!id,
  });
};

export const useStudentsByBatch = (batchId: string) => {
  return useQuery<Student[]>({
    queryKey: ['students', 'batch', batchId],
    queryFn: () => studentsApi.getByBatch(batchId),
    enabled: !!batchId,
    staleTime: 2 * 60 * 1000,
  });
};

export const useStudentsByCourse = (courseId: string) => {
  return useQuery<Student[]>({
    queryKey: ['students', 'course', courseId],
    queryFn: () => studentsApi.getByCourse(courseId),
    enabled: !!courseId,
    staleTime: 2 * 60 * 1000,
  });
};

export const useStudentsByBatchAndCourse = (batchId: string, courseId: string) => {
  return useQuery<Student[]>({
    queryKey: ['students', 'batch', batchId, 'course', courseId],
    queryFn: () => studentsApi.getByBatchAndCourse(batchId, courseId),
    enabled: !!batchId && !!courseId,
    staleTime: 2 * 60 * 1000,
  });
};

export const useCreateStudent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateStudentDto) => studentsApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
};

export const useUpdateStudent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateStudentDto }) =>
      studentsApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['students', variables.id] });
    },
  });
};

export const useDeleteStudent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => studentsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
};
