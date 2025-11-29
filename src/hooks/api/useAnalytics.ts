import { keepPreviousData, useQuery } from '@tanstack/react-query';

import {
  analyticsService,
  type BatchAnalyticsParams,
  type CourseAnalyticsParams,
  type OrgAnalyticsParams,
  type UserAnalyticsParams,
} from '@/services/analyticsService';
import type {
  BatchAnalyticsDetail,
  BatchAnalyticsSummary,
  CourseAnalyticsDetail,
  CourseAnalyticsSummary,
  DashboardAnalytics,
  OrganizationAnalytics,
  PaginatedResponse,
  UserAnalyticsDetail,
  UserAnalyticsOverview,
} from '@/types/analytics';

const orgKey = (params?: OrgAnalyticsParams) => [
  'org-analytics',
  params?.orgName ?? '',
  (params?.orgTypes ?? []).join(','),
  params?.sortBy ?? 'name',
  params?.sortDirection ?? 'ASC',
  params?.pageIndex ?? 0,
  params?.pageSize ?? 10,
];

const courseKey = (params?: CourseAnalyticsParams) => [
  'course-analytics',
  params?.courseName ?? '',
  params?.status ?? 'ACTIVE',
  params?.sortBy ?? 'name',
  params?.sortDirection ?? 'ASC',
  params?.pageIndex ?? 0,
  params?.pageSize ?? 10,
];

const batchKey = (params?: BatchAnalyticsParams) => [
  'batch-analytics',
  params?.orgId ?? '',
  params?.batchName ?? '',
  params?.sortBy ?? 'name',
  params?.sortDirection ?? 'ASC',
  params?.pageIndex ?? 0,
  params?.pageSize ?? 10,
];

const userKey = (params?: UserAnalyticsParams) => [
  'user-analytics',
  params?.userName ?? '',
  params?.courseName ?? '',
  (params?.status ?? []).join(','),
];

export const useOrganizationAnalytics = (params?: OrgAnalyticsParams) =>
  useQuery<PaginatedResponse<OrganizationAnalytics>>({
    queryKey: orgKey(params),
    queryFn: () => analyticsService.getOrganizations(params),
    placeholderData: keepPreviousData,
  });

export const useCourseAnalytics = (params?: CourseAnalyticsParams) =>
  useQuery<PaginatedResponse<CourseAnalyticsSummary>>({
    queryKey: courseKey(params),
    queryFn: () => analyticsService.getCourses(params),
    placeholderData: keepPreviousData,
  });

export const useBatchAnalytics = (params?: BatchAnalyticsParams) =>
  useQuery<PaginatedResponse<BatchAnalyticsSummary>>({
    queryKey: batchKey(params),
    queryFn: () => analyticsService.getBatches(params),
    placeholderData: keepPreviousData,
  });

export const useBatchAnalyticsDetail = (id?: number | string) =>
  useQuery<BatchAnalyticsDetail>({
    queryKey: ['batch-analytics-detail', id ?? ''],
    queryFn: () => analyticsService.getBatchById(id as number),
    enabled: !!id,
  });

export const useCourseAnalyticsDetail = (id?: number | string) =>
  useQuery<CourseAnalyticsDetail>({
    queryKey: ['course-analytics-detail', id ?? ''],
    queryFn: () => analyticsService.getCourseById(id as number),
    enabled: !!id,
  });

export const useUserAnalytics = (params?: UserAnalyticsParams) =>
  useQuery<UserAnalyticsOverview>({
    queryKey: userKey(params),
    queryFn: () => analyticsService.getUserAnalytics(params),
    placeholderData: keepPreviousData,
  });

export const useUserAnalyticsDetail = (id?: number | string, courseName?: string) =>
  useQuery<UserAnalyticsDetail>({
    queryKey: ['user-analytics-detail', id ?? '', courseName ?? ''],
    queryFn: () => analyticsService.getUserAnalyticsById(id as number, courseName as string),
    enabled: !!id && !!courseName,
  });

export const useDashboardAnalytics = () =>
  useQuery<DashboardAnalytics>({
    queryKey: ['dashboard-analytics'],
    queryFn: () => analyticsService.getDashboardAnalytics(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
