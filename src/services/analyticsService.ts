import { SUPERADMIN_ANALYTICS } from '@/constants/endpoints';
import apiClient from '@/services/apiClient';
import type {
  BatchAnalyticsDetail,
  BatchAnalyticsSummary,
  CourseAnalyticsDetail,
  CourseAnalyticsSummary,
  DashboardAnalytics,
  OrganizationAnalytics,
  PaginatedResponse,
  SortDirection,
  UserAnalyticsDetail,
  UserAnalyticsOverview,
  UserStatus,
} from '@/types/analytics';

export interface OrgAnalyticsParams {
  orgName?: string;
  orgTypes?: Array<'COLLEGE' | 'COMPANY'>;
  sortBy?: string;
  sortDirection?: SortDirection;
  pageSize?: number;
  pageIndex?: number;
}

export interface CourseAnalyticsParams {
  courseName?: string;
  status?: 'ACTIVE' | 'INACTIVE';
  sortBy?: string;
  sortDirection?: SortDirection;
  pageSize?: number;
  pageIndex?: number;
}

export interface BatchAnalyticsParams {
  orgId?: number | string;
  batchName?: string;
  sortBy?: string;
  sortDirection?: SortDirection;
  pageSize?: number;
  pageIndex?: number;
}

export interface UserAnalyticsParams {
  userName?: string;
  courseName?: string;
  status?: UserStatus[];
}

export const analyticsService = {
  getOrganizations: (params?: OrgAnalyticsParams) =>
    apiClient
      .get<PaginatedResponse<OrganizationAnalytics>>(SUPERADMIN_ANALYTICS.ORGANIZATIONS.GET_ALL, {
        params: {
          sortBy: 'name',
          sortDirection: 'ASC',
          pageSize: 100,
          pageIndex: 0,
          orgTypes: ['COLLEGE', 'COMPANY'],
          ...params,
        },
      })
      .then((response) => response.data),

  getCourses: (params?: CourseAnalyticsParams) =>
    apiClient
      .get<PaginatedResponse<CourseAnalyticsSummary>>(SUPERADMIN_ANALYTICS.COURSES.GET_ALL, {
        params: {
          status: 'ACTIVE',
          sortBy: 'name',
          sortDirection: 'ASC',
          pageSize: 100,
          pageIndex: 0,
          ...params,
        },
      })
      .then((response) => response.data),

  getCourseById: (id: number | string) =>
    apiClient
      .get<CourseAnalyticsDetail>(SUPERADMIN_ANALYTICS.COURSES.GET_BY_ID(id))
      .then((response) => response.data),

  getBatches: (params?: BatchAnalyticsParams) =>
    apiClient
      .get<PaginatedResponse<BatchAnalyticsSummary>>(SUPERADMIN_ANALYTICS.BATCHES.GET_ALL, {
        params: {
          sortBy: 'name',
          sortDirection: 'ASC',
          pageSize: 100,
          pageIndex: 0,
          ...params,
        },
      })
      .then((response) => response.data),

  getBatchById: (id: number | string) =>
    apiClient
      .get<BatchAnalyticsDetail>(SUPERADMIN_ANALYTICS.BATCHES.GET_BY_ID(id))
      .then((response) => response.data),

  getUserAnalytics: (params?: UserAnalyticsParams) =>
    apiClient
      .get<UserAnalyticsOverview>(SUPERADMIN_ANALYTICS.USERS.GET_ALL, {
        params: {
          status: ['ACTIVE', 'INACTIVE'],
          ...params,
        },
      })
      .then((response) => response.data),

  getUserAnalyticsById: (id: number | string, courseName: string) =>
    apiClient
      .get<UserAnalyticsDetail>(SUPERADMIN_ANALYTICS.USERS.GET_BY_ID(id), {
        params: { courseName },
      })
      .then((response) => response.data),

  getDashboardAnalytics: () =>
    apiClient
      .get<DashboardAnalytics>(SUPERADMIN_ANALYTICS.DASHBOARD.GET_ANALYTICS)
      .then((response) => response.data),
};
