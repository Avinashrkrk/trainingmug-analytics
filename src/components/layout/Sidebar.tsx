import {
  BookOpen,
  Building2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  LayoutDashboard,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ROUTES } from '@/config/routes';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: ROUTES.dashboard },
  { id: 'organizations', label: 'Organizations', icon: Building2, path: ROUTES.organizations },
  {
    id: 'batch-analytics',
    label: 'Batch Analytics',
    icon: GraduationCap,
    path: ROUTES.batchAnalytics,
  },
  {
    id: 'course-analytics',
    label: 'Course Analytics',
    icon: BookOpen,
    path: ROUTES.courseAnalytics,
  },
  { id: 'users', label: 'Users Overview', icon: Users, path: ROUTES.users },
  // { id: 'sales', label: 'Sales Reports', icon: TrendingUp, path: ROUTES.sales },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate(ROUTES.login, { replace: true });
  };

  return (
    <div
      className={cn(
        'flex flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300',
        isCollapsed ? 'w-16' : 'w-64',
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-sidebar-border p-4">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg">
              <img src="/favicon.ico" alt="Company Logo" className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-sidebar-foreground">TrainingMug</h2>
              <p className="text-xs text-muted-foreground">Super Admin</p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              location.pathname === item.path ||
              (item.path === ROUTES.dashboard && location.pathname === '/');

            return (
              <Button
                key={item.id}
                variant={isActive ? 'default' : 'ghost'}
                className={cn(
                  'h-10 w-full justify-start gap-3',
                  isCollapsed && 'justify-center px-0',
                  isActive &&
                    'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90',
                  !isActive &&
                    'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                )}
                asChild
              >
                <Link to={item.path}>
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </Link>
              </Button>
            );
          })}
        </nav>
      </ScrollArea>

      {/* Footer */}
      {!isCollapsed && (
        <div className="space-y-3 border-t border-sidebar-border p-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
              <Users className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-sidebar-foreground">
                {user?.name ?? 'Admin User'}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {user?.email ?? 'admin@trainingmug.com'}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-center bg-red-500 text-white hover:bg-red-400"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>
      )}
    </div>
  );
}
