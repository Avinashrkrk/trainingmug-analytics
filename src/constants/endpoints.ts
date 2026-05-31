export const BASE_URL = import.meta.env.VITE_BACKEND_URL;

export const EMPLOYEE = {
  LOGIN_EMPLOYEE: '/api/employee/login',
  GET_EMPLOYEE: '/api/employee/tm-users',
  GET_EMPLOYEE_BY_ID: (id: string) => `/api/employee/tm-users/${id}`,
};

export const USER_AUTH = {
  LOGIN: '/api/public/user/login',
  SIGNUP: '/api/public/user/signup',
  FORGOT_PASSWORD: (email: string) => `/api/public/user/forget-password/${email}`,
};

// TODO: Add any additional endpoint groups (COURSE, CHAPTER, etc.) when they are implemented.

export const SUPERADMIN_ANALYTICS = {
  DASHBOARD: {
    GET_ANALYTICS: '/api/superadmin/trainingmug/dashboard-analytics/get',
  },
  ORGANIZATIONS: {
    GET_ALL: '/api/superadmin/trainingmug/org-analytics/getAll',
  },
  COURSES: {
    GET_ALL: '/api/superadmin/trainingmug/course-analytics/getAll',
    GET_BY_ID: (id: number | string) => `/api/superadmin/trainingmug/course-analytics/get/${id}`,
  },
  BATCHES: {
    GET_ALL: '/api/superadmin/trainingmug/batch-analytics/getAll',
    GET_BY_ID: (id: number | string) => `/api/superadmin/trainingmug/batch-analytics/get/${id}`,
  },
  USERS: {
    GET_ALL: '/api/superadmin/trainingmug/user-analytics/getAll',
    GET_BY_ID: (id: number | string) => `/api/superadmin/trainingmug/user-analytics/get/${id}`,
  },
  QUIZ: {
    GET_ANALYTICS: '/api/superadmin/quiz/analytics',
    GET_STUDENTS: '/api/superadmin/quiz/students',
    EXPORT_CSV: '/api/superadmin/export-csv',
  },
  CODING: {
    GET_ANALYTICS: '/api/superadmin/coding/analytics',
    GET_STUDENTS: '/api/superadmin/coding/students',
    EXPORT_CSV: '/api/superadmin/coding/export-csv',
  },
  CAPSTONE: {
    GET_ANALYTICS: '/api/superadmin/capstone/analytics',
    GET_STUDENTS: '/api/superadmin/capstone/students',
    EXPORT_CSV: '/api/superadmin/capstone/export-csv',
  },
};
