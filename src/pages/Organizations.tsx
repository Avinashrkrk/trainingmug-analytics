import {
  Building2,
  Calendar,
  GraduationCap,
  LayoutGrid,
  Loader2,
  Mail,
  Phone,
  Search,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';

import ErrorMessage from '@/components/common/ErrorMessage';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Badge } from '@/components/ui/badge';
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
import { useDashboardAnalytics, useOrganizationAnalytics } from '@/hooks/api/useAnalytics';
import type { OrganizationAnalytics, PaginatedResponse } from '@/types/analytics';

const CDN_URL = import.meta.env.VITE_CDN_URL;
const resolveMediaUrl = (path?: string) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `${CDN_URL}/${path}`;
};

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

const ORG_TYPES: Array<'COLLEGE' | 'COMPANY'> = ['COLLEGE', 'COMPANY'];

export default function Organizations() {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const {
    data: orgData,
    isLoading: isOrgLoading,
    isError: isOrgError,
    refetch: refetchOrgs,
    isFetching: isOrgFetching,
  } = useOrganizationAnalytics({
    orgName: debouncedSearchTerm || undefined,
    orgTypes: ORG_TYPES,
    sortBy: 'name',
    sortDirection: 'ASC',
    pageIndex: 0,
    pageSize: 25,
  });

  const { data: dashboardData, isLoading: isDashLoading } = useDashboardAnalytics();

  const organizationResponse = orgData as PaginatedResponse<OrganizationAnalytics> | undefined;
  const organizations = organizationResponse?.content ?? [];

  const totalOrgs = dashboardData?.totalOrg ?? 0;
  const collegeCount = Math.round((totalOrgs * (dashboardData?.collegeTypePercentage ?? 0)) / 100);
  const companyCount = totalOrgs - collegeCount;

  if (isOrgLoading || isDashLoading) {
    return (
      <div className="p-6">
        <LoadingSpinner text="Loading organizations..." />
      </div>
    );
  }

  if (isOrgError) {
    return (
      <div className="p-6">
        <ErrorMessage message="Unable to load organizations." onRetry={refetchOrgs} />
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Organizations</h2>
        <div className="flex items-center space-x-2">
          <Building2 className="h-6 w-6 text-primary" />
          <span className="text-lg font-medium">{totalOrgs} Total Organizations</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        <Card className="transition-colors hover:border-primary/50">
          <CardContent className="flex h-full flex-col justify-center p-6">
            <div className="mb-2 flex items-center gap-3">
              <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900/30">
                <LayoutGrid className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="text-2xl font-bold">{totalOrgs}</span>
            </div>
            <p className="text-sm font-medium text-muted-foreground">Total Organizations</p>
            {dashboardData?.orgInThisMonth ? (
              <p className="mt-1 text-xs text-emerald-500">
                +{dashboardData.orgInThisMonth} this month
              </p>
            ) : null}
          </CardContent>
        </Card>

        <Card className="transition-colors hover:border-primary/50">
          <CardContent className="flex h-full flex-col justify-center p-6">
            <div className="mb-2 flex items-center gap-3">
              <div className="rounded-lg bg-emerald-100 p-2 dark:bg-emerald-900/30">
                <GraduationCap className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <span className="text-2xl font-bold">{collegeCount}</span>
            </div>
            <p className="text-sm font-medium text-muted-foreground">Colleges</p>
          </CardContent>
        </Card>

        <Card className="transition-colors hover:border-primary/50">
          <CardContent className="flex h-full flex-col justify-center p-6">
            <div className="mb-2 flex items-center gap-3">
              <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900/30">
                <Building2 className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <span className="text-2xl font-bold">{companyCount}</span>
            </div>
            <p className="text-sm font-medium text-muted-foreground">Companies</p>
          </CardContent>
        </Card>

        <Card className="transition-colors hover:border-primary/50">
          <CardContent className="flex h-full flex-col justify-center p-6">
            <div className="mb-2 flex items-center gap-3">
              <div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900/30">
                <Users className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              </div>
              <span className="text-2xl font-bold">{dashboardData?.totalUsers ?? 0}</span>
            </div>
            <p className="text-sm font-medium text-muted-foreground">Total Students</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {dashboardData?.activeUsers ?? 0} active
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="flex flex-col">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-bold">Organizations Overview</CardTitle>
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
              <Input
                placeholder="Search organizations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border-border bg-background pl-10 pr-10"
              />
              {isOrgFetching && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 transform">
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                </div>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-[30%]">Organization</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Contact Person</TableHead>
                  <TableHead>Contact Info</TableHead>
                  <TableHead>Onboarded</TableHead>
                  <TableHead className="text-center">Batches</TableHead>
                  <TableHead className="text-center">Students</TableHead>
                  <TableHead className="text-center">Active</TableHead>
                  <TableHead className="text-center">Activity Rate</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {organizations.map((org: OrganizationAnalytics) => (
                  <TableRow key={org.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        {org.logoUrl ? (
                          <img
                            src={resolveMediaUrl(org.logoUrl)}
                            alt={org.name}
                            className="h-9 w-9 rounded-md border bg-background object-cover"
                          />
                        ) : (
                          <div className="flex h-9 w-9 items-center justify-center rounded-md border bg-muted">
                            <Building2 className="h-4 w-4 text-muted-foreground" />
                          </div>
                        )}
                        <div className="min-w-0 max-w-[200px]">
                          <div className="truncate font-medium" title={org.name}>
                            {org.name}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {org.contactPerson}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={`text-[10px] font-medium ${
                          org.type === 'COLLEGE'
                            ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                            : 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                        }`}
                      >
                        {org.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm font-medium">{org.contactPerson}</div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-0.5 text-sm">
                        <div className="flex items-center text-muted-foreground">
                          <Mail className="mr-1.5 h-3 w-3" />
                          <span className="max-w-[140px] truncate" title={org.contactEmail}>
                            {org.contactEmail}
                          </span>
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Phone className="mr-1.5 h-3 w-3" />
                          <span>{org.contactPhone}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="mr-1.5 h-3 w-3" />
                        {formatDate(org.onboardedDate)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-center font-medium">{org.totalBatches}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-center font-medium">{org.totalStudents}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-center font-medium text-emerald-500">
                        {org.activeStudents}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="mx-auto flex w-full max-w-[100px] items-center justify-end gap-2">
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${org.activityRate}%` }}
                          ></div>
                        </div>
                        <span className="w-8 text-right text-xs font-medium">
                          {org.activityRate}%
                        </span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {organizations.length === 0 && (
            <div className="py-10 text-center text-muted-foreground">
              {searchTerm
                ? 'No organizations found matching your search.'
                : 'No organizations available.'}
            </div>
          )}
        </CardContent>
      </Card>

      <div>
        <h2 className="mb-4 text-xl font-semibold">Recent Organizations</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {dashboardData?.recentOrgDTOS.map((org) => (
            <Card key={org.id} className="transition-colors hover:border-primary/50">
              <CardContent className="space-y-4 p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="line-clamp-1 text-lg font-semibold" title={org.name}>
                      {org.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{org.contactPerson}</p>
                  </div>
                  <Badge
                    variant="secondary"
                    className={`text-[10px] font-medium ${
                      org.type === 'COLLEGE'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                        : 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                    }`}
                  >
                    {org.type}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="mb-0.5 block text-xs text-muted-foreground">Students</span>
                    <span className="font-semibold text-foreground">{org.totalStudents}</span>
                  </div>
                  <div>
                    <span className="mb-0.5 block text-xs text-muted-foreground">Onboarded</span>
                    <span className="font-medium text-foreground">
                      {formatDate(org.onboardedDate)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {(!dashboardData?.recentOrgDTOS || dashboardData.recentOrgDTOS.length === 0) && (
            <div className="col-span-3 rounded-lg border border-dashed bg-card py-10 text-center text-muted-foreground">
              No recent organizations found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
