import {
  Activity,
  BarChart as BarChartIcon,
  BookOpen,
  Calendar,
  Eye,
  Loader2,
  PieChart as PieChartIcon,
  Search,
  TrendingUp,
  UserCheck,
  Users as UsersIcon,
  UserX,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import LoadingSpinner from '@/components/common/LoadingSpinner';
import UserDetailsModal from '@/components/modals/UserDetailsModal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useUserAnalytics } from '@/hooks/api/useAnalytics'; // REMOVED useUserAnalyticsDetail from here
import type { CourseLearner, UserAnalyticsOverview } from '@/types/analytics';

type FilterType = 'all' | 'active' | 'inactive';

type ProcessedUser = CourseLearner & {
  enrolledCourses: string[];
  totalCourses: number;
};

const formatDate = (dateString?: string) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const CourseTick = ({ x, y, payload }: { x: number; y: number; payload: { value: string } }) => (
  <g transform={`translate(${x},${y})`}>
    <text
      x={0}
      y={0}
      dy={16}
      textAnchor="end"
      fill="currentColor"
      style={{ fontSize: 10 }}
      transform="rotate(-25)"
    >
      {payload.value.length > 15 ? `${payload.value.substring(0, 15)}...` : payload.value}
    </text>
  </g>
);

export default function Users() {
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  // Stores list of ALL course summaries for the selected user
  const [selectedUserRecords, setSelectedUserRecords] = useState<CourseLearner[]>([]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // 1. GLOBAL DATA (Charts)
  const { data: globalData, isLoading: isGlobalLoading } = useUserAnalytics({
    userName: undefined,
    status: ['ACTIVE', 'INACTIVE'],
  });

  // 2. TABLE DATA (List)
  const {
    data: tableData,
    isLoading: isTableLoading,
    isFetching: isTableFetching,
  } = useUserAnalytics({
    userName: debouncedSearchTerm || undefined,
    status: ['ACTIVE', 'INACTIVE'],
  });

  // --- CHART PREP ---
  const analytics = globalData as UserAnalyticsOverview | undefined;
  const completionDistribution = analytics?.completionRateDTO
    ? [
        { range: '0-20%', count: analytics.completionRateDTO.zeroToTwentyCount },
        { range: '21-40%', count: analytics.completionRateDTO.twentyOneToFortyCount },
        { range: '41-60%', count: analytics.completionRateDTO.fortyOneToSixtyCount },
        { range: '61-80%', count: analytics.completionRateDTO.sixtyOneToEightyCount },
        { range: '81-100%', count: analytics.completionRateDTO.eightyOneToHundredCount },
      ]
    : [];

  const activityData = [
    { name: 'Active', value: analytics?.activeUsers ?? 0, color: '#10b981' },
    { name: 'Inactive', value: analytics?.inactiveUsers ?? 0, color: '#ef4444' },
  ];

  // --- DATA DEDUPLICATION ---
  const processedUsers = useMemo(() => {
    const tableAnalytics = tableData as UserAnalyticsOverview | undefined;
    const rawUsers = tableAnalytics?.tm_user ?? [];

    const uniqueUsersMap = new Map();

    rawUsers.forEach((user) => {
      if (!uniqueUsersMap.has(user.id)) {
        uniqueUsersMap.set(user.id, {
          ...user,
          enrolledCourses: [user.courseName],
          totalCourses: 1,
        });
      } else {
        const existingUser = uniqueUsersMap.get(user.id);
        existingUser.enrolledCourses.push(user.courseName);
        existingUser.totalCourses += 1;

        if (new Date(user.lastLoggedInDate) > new Date(existingUser.lastLoggedInDate)) {
          existingUser.lastLoggedInDate = user.lastLoggedInDate;
        }
        existingUser.courseCompletion = Math.max(
          existingUser.courseCompletion,
          user.courseCompletion,
        );
      }
    });

    return Array.from(uniqueUsersMap.values());
  }, [tableData]);

  const filteredUsers = useMemo(() => {
    return filterType === 'all'
      ? processedUsers
      : filterType === 'active'
        ? processedUsers.filter((user) => user.status === 'ACTIVE')
        : processedUsers.filter((user) => user.status === 'INACTIVE');
  }, [processedUsers, filterType]);

  // --- CLICK HANDLER ---
  const handleUserClick = (user: ProcessedUser) => {
    const tableAnalytics = tableData as UserAnalyticsOverview | undefined;
    const rawUsers = tableAnalytics?.tm_user ?? [];

    // Find ALL raw summary records for this user ID
    const allCoursesForUser = rawUsers.filter((u) => u.id === user.id);
    setSelectedUserRecords(allCoursesForUser);
  };

  interface StatCardProps {
    icon: React.ReactElement;
    label: string;
    value: string | number;
    bgClass: string;
    iconColor: string;
  }

  const StatCard = ({ icon, label, value, bgClass, iconColor }: StatCardProps) => (
    <Card className="transition-colors hover:border-primary/50">
      <CardContent className="flex h-full flex-col justify-center p-6">
        <div className="mb-2 flex items-center gap-3">
          <div className={`rounded-lg p-2 ${bgClass}`}>
            <icon.type className={`h-5 w-5 ${iconColor}`} />
          </div>
          <span className="text-2xl font-bold">{value}</span>
        </div>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
      </CardContent>
    </Card>
  );

  if (isGlobalLoading) {
    return (
      <div className="p-6">
        <LoadingSpinner text="Loading dashboard..." />
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Users Overview</h1>
          <p className="mt-1 text-muted-foreground">Manage and analyze learner performance</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
        <StatCard
          icon={<UsersIcon />}
          label="Total Users"
          value={analytics?.totalUsers ?? 0}
          bgClass="bg-blue-100 dark:bg-blue-900/30"
          iconColor="text-blue-600 dark:text-blue-400"
        />
        <StatCard
          icon={<UserCheck />}
          label="Active Users"
          value={analytics?.activeUsers ?? 0}
          bgClass="bg-emerald-100 dark:bg-emerald-900/30"
          iconColor="text-emerald-600 dark:text-emerald-400"
        />
        <StatCard
          icon={<UserX />}
          label="Inactive Users"
          value={analytics?.inactiveUsers ?? 0}
          bgClass="bg-red-100 dark:bg-red-900/30"
          iconColor="text-red-600 dark:text-red-400"
        />
        <StatCard
          icon={<Activity />}
          label="Activity Rate"
          value={`${analytics?.activityRate ?? 0}%`}
          bgClass="bg-purple-100 dark:bg-purple-900/30"
          iconColor="text-purple-600 dark:text-purple-400"
        />
        <StatCard
          icon={<TrendingUp />}
          label="Avg Completion"
          value={`${Math.round(analytics?.averageCompletion ?? 0)}%`}
          bgClass="bg-orange-100 dark:bg-orange-900/30"
          iconColor="text-orange-600 dark:text-orange-400"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <PieChartIcon className="h-4 w-4 text-muted-foreground" /> User Status Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="min-h-[250px] flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={activityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {activityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    borderColor: 'hsl(var(--border))',
                    color: 'hsl(var(--foreground))',
                  }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChartIcon className="h-4 w-4 text-muted-foreground" /> Completion Rates
            </CardTitle>
          </CardHeader>
          <CardContent className="min-h-[250px] flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={completionDistribution}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="range"
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'hsl(var(--muted)/0.2)' }}
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    borderColor: 'hsl(var(--border))',
                    color: 'hsl(var(--foreground))',
                  }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <UsersIcon className="h-4 w-4 text-muted-foreground" /> Course Enrollment
            </CardTitle>
          </CardHeader>
          <CardContent className="min-h-[250px] flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={analytics?.courseEnrollmentDTO ?? []}
                margin={{ top: 10, right: 10, left: -20, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="courseName"
                  tick={CourseTick}
                  interval={0}
                  height={60}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'hsl(var(--muted)/0.2)' }}
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    borderColor: 'hsl(var(--border))',
                    color: 'hsl(var(--foreground))',
                  }}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" />
                <Bar name="Total" dataKey="totalStudents" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar name="Active" dataKey="activeStudents" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Table Section */}
      <Card>
        <CardHeader>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <CardTitle>User List</CardTitle>
              <div className="flex rounded-lg bg-muted p-1">
                {(['all', 'active', 'inactive'] as FilterType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`rounded-md px-3 py-1 text-xs font-medium capitalize transition-all ${
                      filterType === type
                        ? 'bg-background text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border-border bg-background pl-10 pr-10"
              />
              {isTableFetching && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 transform">
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                </div>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="min-h-[200px] overflow-x-auto">
            {isTableLoading && !isGlobalLoading ? (
              <div className="flex items-center justify-center p-8">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="w-[200px]">Learner</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Courses</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Completion</TableHead>
                    <TableHead>Last Active</TableHead>
                    <TableHead>Enrolled</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user: ProcessedUser) => (
                    <TableRow
                      key={user.id}
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => handleUserClick(user)}
                    >
                      <TableCell>
                        <div>
                          <div className="font-medium">{user.name}</div>
                          <div className="text-xs text-muted-foreground">{user.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">{user.phone}</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <BookOpen className="h-3 w-3 text-muted-foreground" />
                            <span
                              className="w-40 truncate text-sm font-medium"
                              title={user.enrolledCourses[0]}
                            >
                              {user.enrolledCourses[0]}
                            </span>
                          </div>
                          {user.totalCourses > 1 && (
                            <Badge variant="outline" className="h-5 w-fit px-1.5 text-[10px]">
                              +{user.totalCourses - 1} more
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={user.status === 'ACTIVE' ? 'default' : 'secondary'}
                          className={
                            user.status === 'ACTIVE'
                              ? 'bg-green-500/15 text-green-700 hover:bg-green-500/25 dark:bg-green-900/30 dark:text-green-400'
                              : ''
                          }
                        >
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1 text-xs text-muted-foreground">
                          <div>
                            Quiz: {user.progress.passedQuizzes}/{user.progress.totalQuizzes}
                          </div>
                          <div>
                            Code: {user.progress.passedCoding}/{user.progress.totalCoding}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full bg-blue-600"
                              style={{ width: `${user.courseCompletion}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium">
                            {Math.round(user.courseCompletion)}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm text-muted-foreground">
                          {user.lastLoggedInDate ? formatDate(user.lastLoggedInDate) : 'Never'}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3" /> {formatDate(user.enrolled_Date)}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-primary"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUserClick(user);
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {filteredUsers.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={9} className="h-24 text-center">
                        No users found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </div>
        </CardContent>
      </Card>

      <UserDetailsModal
        isOpen={selectedUserRecords.length > 0}
        userRecords={selectedUserRecords}
        onClose={() => setSelectedUserRecords([])}
      />
    </div>
  );
}
