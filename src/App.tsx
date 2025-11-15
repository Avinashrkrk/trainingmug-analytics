import { useState } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Dashboard from '@/pages/Dashboard';
import BatchAnalytics from '@/pages/BatchAnalytics';
import CourseAnalytics from '@/pages/CourseAnalytics';
import Organizations from '@/pages/Organizations';
import Users from '@/pages/Users';
import Sales from '@/pages/Sales';

const queryClient = new QueryClient();

const App = () => {
  const [activeItem, setActiveItem] = useState('dashboard');

  const getPageTitle = () => {
    switch (activeItem) {
      case 'dashboard':
        return 'Dashboard Overview';
      case 'organizations':
        return 'Organizations Management';
      case 'batch-analytics':
        return 'Batch Analytics';
      case 'course-analytics':
        return 'Course Analytics';
      case 'users':
        return 'Users Overview';
      case 'sales':
        return 'Sales Reports';
      default:
        return 'TrainingMug Admin';
    }
  };

  const getPageSubtitle = () => {
    switch (activeItem) {
      case 'dashboard':
        return 'Monitor your platform performance and key metrics';
      case 'organizations':
        return 'Manage colleges and companies on your platform';
      case 'batch-analytics':
        return 'Analyze batch performance and student progress';
      case 'course-analytics':
        return 'Track course enrollment and completion rates';
      case 'users':
        return 'Monitor user activity and engagement';
      case 'sales':
        return 'Track revenue and growth metrics';
      default:
        return '';
    }
  };

  const renderCurrentPage = () => {
    switch (activeItem) {
      case 'dashboard':
        return <Dashboard />;
      case 'organizations':
        return <Organizations />;
      case 'batch-analytics':
        return <BatchAnalytics />;
      case 'course-analytics':
        return <CourseAnalytics />;
      case 'users':
        return <Users />;
      case 'sales':
        return <Sales />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <DashboardLayout
          activeItem={activeItem}
          onItemClick={setActiveItem}
          title={getPageTitle()}
          subtitle={getPageSubtitle()}
        >
          {renderCurrentPage()}
        </DashboardLayout>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;