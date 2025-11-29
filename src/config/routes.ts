export const ROUTES = {
  dashboard: '/',
  login: '/login',
  organizations: '/organizations',
  batchAnalytics: '/batch-analytics',
  courseAnalytics: '/course-analytics',
  users: '/users',
} as const;

export type RouteKey = keyof typeof ROUTES;

export const getRoute = (key: RouteKey): string => {
  return ROUTES[key];
};

export interface RouteMetadata {
  path: string;
  title: string;
  subtitle: string;
}

export const ROUTE_METADATA: Record<RouteKey, RouteMetadata> = {
  dashboard: {
    path: ROUTES.dashboard,
    title: 'Dashboard Overview',
    subtitle: 'Monitor your platform performance and key metrics',
  },
  login: {
    path: ROUTES.login,
    title: 'Login',
    subtitle: 'Securely access the TrainingMug platform',
  },
  organizations: {
    path: ROUTES.organizations,
    title: 'Organizations Management',
    subtitle: 'Manage colleges and companies on your platform',
  },
  batchAnalytics: {
    path: ROUTES.batchAnalytics,
    title: 'Batch Analytics',
    subtitle: 'Analyze batch performance and student progress',
  },
  courseAnalytics: {
    path: ROUTES.courseAnalytics,
    title: 'Course Analytics',
    subtitle: 'Track course enrollment and completion rates',
  },
  users: {
    path: ROUTES.users,
    title: 'Users Overview',
    subtitle: 'Monitor user activity and engagement',
  },
};
