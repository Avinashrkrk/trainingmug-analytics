import { Outlet, useLocation } from 'react-router-dom';

import { ROUTE_METADATA, ROUTES } from '@/config/routes';

import Header from './Header';
import Sidebar from './Sidebar';

export default function DashboardLayout() {
  const location = useLocation();

  // Get current route metadata based on pathname
  const getCurrentRoute = () => {
    const path = location.pathname;

    if (path === ROUTES.dashboard || path === '/') {
      return ROUTE_METADATA.dashboard;
    }
    if (path === ROUTES.organizations) {
      return ROUTE_METADATA.organizations;
    }
    if (path === ROUTES.batchAnalytics) {
      return ROUTE_METADATA.batchAnalytics;
    }
    if (path === ROUTES.courseAnalytics) {
      return ROUTE_METADATA.courseAnalytics;
    }
    if (path === ROUTES.users) {
      return ROUTE_METADATA.users;
    }
    if (path === ROUTES.sales) {
      return ROUTE_METADATA.sales;
    }

    // Default to dashboard
    return ROUTE_METADATA.dashboard;
  };

  const currentRoute = getCurrentRoute();

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title={currentRoute.title} subtitle={currentRoute.subtitle} />
        <main className="flex-1 overflow-auto bg-background">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
