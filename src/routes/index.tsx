import { createBrowserRouter, Navigate } from 'react-router-dom';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { ROUTES } from '@/config/routes';
import BatchAnalytics from '@/pages/BatchAnalytics';
import CourseAnalytics from '@/pages/CourseAnalytics';
import Dashboard from '@/pages/Dashboard';
import Login from '@/pages/Login';
import NotFound from '@/pages/NotFound';
import Organizations from '@/pages/Organizations';
import Users from '@/pages/Users';
import ProtectedRoute from '@/routes/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: ROUTES.login,
    element: <Login />,
  },
  {
    path: '/',
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: 'organizations',
            element: <Organizations />,
          },
          {
            path: 'batch-analytics',
            element: <BatchAnalytics />,
          },
          {
            path: 'course-analytics',
            element: <CourseAnalytics />,
          },
          {
            path: 'users',
            element: <Users />,
          },
        ],
      },
    ],
  },
  {
    path: '/404',
    element: <NotFound />,
  },
  {
    path: '*',
    element: <Navigate to="/404" replace />,
  },
]);
