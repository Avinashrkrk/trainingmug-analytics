import { Activity, Building2, GraduationCap, PieChart as PieChartIcon, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

import ErrorMessage from '@/components/common/ErrorMessage';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useDashboardAnalytics } from '@/hooks/api/useAnalytics';

const CDN_URL = import.meta.env.VITE_CDN_URL;
const resolveMediaUrl = (path?: string) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `${CDN_URL}/${path}`;
};

const SimpleBarChart = ({ data }: { data: Record<string, number> }) => {
  const maxValue = Math.max(...Object.values(data), 1);
  return (
    <div className="flex h-64 justify-between gap-2 px-2 pt-8">
      {Object.entries(data).map(([month, value]) => (
        <div
          key={month}
          className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
        >
          <div className="relative flex w-full flex-1 items-end rounded-t-sm bg-muted/20 transition-colors hover:bg-muted/30">
            <div
              className="relative w-full rounded-t-sm bg-emerald-500/90 transition-all duration-500 ease-out group-hover:bg-emerald-500"
              style={{ height: `${(value / maxValue) * 100}%` }}
            >
              <div className="pointer-events-none absolute -top-10 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded border bg-popover px-2 py-1 text-xs font-medium text-popover-foreground opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                {value} Students
              </div>
            </div>
          </div>
          <span className="w-full truncate text-center text-[10px] font-medium text-muted-foreground">
            {month}
          </span>
        </div>
      ))}
    </div>
  );
};

const SimplePieChart = ({
  percent,
  color1 = '#3b82f6',
  color2 = '#10b981',
  label1,
  label2,
}: {
  percent: number;
  color1?: string;
  color2?: string;
  label1: string;
  label2: string;
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-4">
      <div
        className="relative h-48 w-48 rounded-full shadow-sm"
        style={{
          background: `conic-gradient(${color1} 0% ${percent}%, ${color2} ${percent}% 100%)`,
        }}
      />

      <div className="mt-6 flex gap-6">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full" style={{ background: color1 }} />
          <span className="text-sm font-medium text-muted-foreground">
            {label1} ({percent}%)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full" style={{ background: color2 }} />
          <span className="text-sm font-medium text-muted-foreground">
            {label2} ({100 - percent}%)
          </span>
        </div>
      </div>
    </div>
  );
};

const SimpleDonutChart = ({
  percent,
  label,
}: {
  percent: number;
  label: string;
  subLabel: string;
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-4">
      <div
        className="relative flex h-48 w-48 items-center justify-center rounded-full"
        style={{
          background: `conic-gradient(#22c55e 0% ${percent}%, #ef4444 ${percent}% 100%)`,
        }}
      >
        <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-card">
          <span className="text-3xl font-bold">{percent}%</span>
          <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
        </div>
      </div>
      <div className="mt-6 flex gap-6">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-green-500" />
          <span className="text-sm font-medium text-muted-foreground">Active</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500" />
          <span className="text-sm font-medium text-muted-foreground">Inactive</span>
        </div>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const { data, isLoading, isError, refetch } = useDashboardAnalytics();

  if (isLoading) {
    return (
      <div className="p-6">
        <LoadingSpinner text="Loading dashboard analytics..." />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="p-6">
        <ErrorMessage message="Unable to load dashboard data." onRetry={refetch} />
      </div>
    );
  }

  const {
    totalOrg,
    orgInThisMonth,
    totalBatches,
    batchesInThisMonth,
    totalUsers,
    usersInThisWeek,
    activeUsers,
    activityRate,
    collegeTypePercentage,
    recentOrgDTOS,
    recentBatchesDTOS,
    studentsPerMonthCount,
  } = data;

  const activeUserPercentage = totalUsers > 0 ? Math.round((activeUsers / totalUsers) * 100) : 0;

  return (
    <div className="space-y-6 p-6 pb-20 duration-500 animate-in fade-in">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="transition-colors hover:border-primary/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Organizations</CardTitle>
            <div className="rounded-full bg-blue-500/10 p-2">
              <Building2 className="h-4 w-4 text-blue-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrg}</div>
            <p className="mt-1 flex items-center text-xs text-muted-foreground">
              <span className="mr-1 flex items-center font-medium text-emerald-500">
                +{orgInThisMonth}
              </span>
              this month
            </p>
          </CardContent>
        </Card>

        <Card className="transition-colors hover:border-primary/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Batches</CardTitle>
            <div className="rounded-full bg-emerald-500/10 p-2">
              <GraduationCap className="h-4 w-4 text-emerald-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBatches}</div>
            <p className="mt-1 flex items-center text-xs text-muted-foreground">
              <span className="mr-1 flex items-center font-medium text-emerald-500">
                +{batchesInThisMonth}
              </span>
              this month
            </p>
          </CardContent>
        </Card>

        <Card className="transition-colors hover:border-primary/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <div className="rounded-full bg-purple-500/10 p-2">
              <Users className="h-4 w-4 text-purple-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers}</div>
            <p className="mt-1 flex items-center text-xs text-muted-foreground">
              <span className="mr-1 flex items-center font-medium text-emerald-500">
                +{usersInThisWeek}
              </span>
              this week
            </p>
          </CardContent>
        </Card>

        <Card className="transition-colors hover:border-primary/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Activity Rate</CardTitle>
            <div className="rounded-full bg-orange-500/10 p-2">
              <Activity className="h-4 w-4 text-orange-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activityRate}%</div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-1.5 rounded-full bg-emerald-500 transition-all duration-1000"
                style={{ width: `${activityRate}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="flex h-full flex-col">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Recent Organizations</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs" asChild>
              <Link to="/organizations">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            {recentOrgDTOS.map((org) => (
              <div
                key={org.id}
                className="flex items-center justify-between border-b border-border/50 pb-3 last:border-0 last:pb-0"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-border/50 bg-muted">
                    {org.logoUrl ? (
                      <img
                        src={resolveMediaUrl(org.logoUrl)}
                        alt={org.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Building2 className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <p className="w-40 truncate text-sm font-medium md:w-auto">{org.name}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="capitalize">{org.type.toLowerCase()}</span>
                      <span>•</span>
                      <span>{org.contactPerson}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block text-sm font-bold">{org.totalStudents} students</span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(org.onboardedDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
            {recentOrgDTOS.length === 0 && (
              <div className="flex h-20 items-center justify-center text-sm text-muted-foreground">
                No recent organizations
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="flex h-full flex-col">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Recent Batches</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs" asChild>
              <Link to="/batch-analytics">View All</Link>
            </Button>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            {recentBatchesDTOS.map((batch) => (
              <div
                key={batch.id}
                className="flex items-center justify-between border-b border-border/50 pb-3 last:border-0 last:pb-0"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-border/50 bg-muted">
                    {batch.profilePictureUrl ? (
                      <img
                        src={resolveMediaUrl(batch.profilePictureUrl)}
                        alt={batch.batchName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <GraduationCap className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <p className="w-40 truncate text-sm font-medium md:w-auto">{batch.batchName}</p>
                    <p className="truncate text-xs text-muted-foreground">{batch.orgName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block text-sm font-bold">{batch.totalStudents} students</span>
                  <span className="text-xs font-medium text-green-500">
                    {batch.activeStudents} active
                  </span>
                </div>
              </div>
            ))}
            {recentBatchesDTOS.length === 0 && (
              <div className="flex h-20 items-center justify-center text-sm text-muted-foreground">
                No recent batches
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChartIcon className="h-5 w-5 text-muted-foreground" />
              Organization Types
            </CardTitle>
          </CardHeader>
          <CardContent>
            <SimplePieChart percent={collegeTypePercentage} label1="Colleges" label2="Companies" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              User Activity Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <SimpleDonutChart
              percent={activeUserPercentage}
              label="Active Users"
              subLabel={`${activeUsers} / ${totalUsers} Users`}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Student Enrollment Growth</CardTitle>
          <CardDescription>Monthly student registration overview</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Type assertion to fix TS index signature issue */}
          <SimpleBarChart data={studentsPerMonthCount as unknown as Record<string, number>} />
        </CardContent>
      </Card>
    </div>
  );
}
