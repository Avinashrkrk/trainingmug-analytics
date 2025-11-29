/**
 * Courses API Hooks
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  type CourseAnalytics,
  coursesApi,
  type CreateCourseDto,
  type UpdateCourseDto,
} from '@/services/api/courses';
import type { Course } from '@/types/dashboard';

export const useCourses = () => {
  return useQuery<Course[]>({
    queryKey: ['courses'],
    queryFn: () => coursesApi.getAll(),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useCourse = (id: string) => {
  return useQuery<Course>({
    queryKey: ['courses', id],
    queryFn: () => coursesApi.getById(id),
    enabled: !!id,
  });
};

export const useCoursesByBatch = (batchId: string) => {
  return useQuery<Course[]>({
    queryKey: ['courses', 'batch', batchId],
    queryFn: () => coursesApi.getByBatch(batchId),
    enabled: !!batchId,
    staleTime: 2 * 60 * 1000,
  });
};

export const useCourseAnalytics = (id: string) => {
  return useQuery<CourseAnalytics>({
    queryKey: ['courses', id, 'analytics'],
    queryFn: () => coursesApi.getAnalytics(id),
    enabled: !!id,
    staleTime: 2 * 60 * 1000,
  });
};

export const useCreateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCourseDto) => coursesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });
};

export const useUpdateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCourseDto }) =>
      coursesApi.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      queryClient.invalidateQueries({ queryKey: ['courses', variables.id] });
    },
  });
};

export const useDeleteCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => coursesApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });
};
