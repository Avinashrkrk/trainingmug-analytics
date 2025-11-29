import { ArrowLeft, BookOpen, Building2, GraduationCap, UserCheck, Users } from 'lucide-react';
import { useState } from 'react';

import ErrorMessage from '@/components/common/ErrorMessage';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useBatchAnalytics, useBatchAnalyticsDetail } from '@/hooks/api/useAnalytics';
import type {
  BatchAnalyticsSummary,
  BatchCourseAnalytics,
  PaginatedResponse,
} from '@/types/analytics';

const CDN_URL = import.meta.env.VITE_CDN_URL;
const resolveMediaUrl = (path?: string) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `${CDN_URL}/${path}`;
};

export default function BatchAnalytics() {
  const [selectedBatchId, setSelectedBatchId] = useState<number | null>(null);

  const { data, isLoading, isError, refetch } = useBatchAnalytics({
    sortBy: 'name',
    sortDirection: 'ASC',
    pageIndex: 0,
    pageSize: 30,
  });

  const {
    data: batchDetail,
    isLoading: isDetailLoading,
    refetch: refetchDetail,
  } = useBatchAnalyticsDetail(selectedBatchId ?? undefined);

  if (isLoading) {
    return (
      <div className="p-6">
        <LoadingSpinner text="Loading batch analytics..." />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6">
        <ErrorMessage message="Unable to load batch analytics." onRetry={refetch} />
      </div>
    );
  }

  const batchResponse = data as unknown as PaginatedResponse<BatchAnalyticsSummary>;
  const batches = batchResponse?.content ?? [];

  if (selectedBatchId) {
    if (isDetailLoading || !batchDetail) {
      return (
        <div className="p-6">
          <LoadingSpinner text="Loading batch details..." />
        </div>
      );
    }

    return (
      <div className="space-y-6 p-6">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Button variant="ghost" size="sm" onClick={() => setSelectedBatchId(null)}>
            Batch Analytics
          </Button>
          <span>/</span>
          <span className="font-medium text-foreground">{batchDetail.name}</span>
        </div>

        <Button variant="outline" onClick={() => setSelectedBatchId(null)} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Batches
        </Button>

        <div className="space-y-6 rounded-lg border bg-card p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-4">
              {batchDetail.profilePictureUrl && (
                <img
                  src={resolveMediaUrl(batchDetail.profilePictureUrl)}
                  alt={batchDetail.name}
                  className="h-16 w-16 rounded-lg border object-cover"
                />
              )}
              <div>
                <h1 className="text-2xl font-bold">{batchDetail.name}</h1>
                <p className="text-sm text-muted-foreground">
                  {new Date(batchDetail.startDate).toLocaleDateString()} -{' '}
                  {new Date(batchDetail.endDate).toLocaleDateString()}
                </p>
              </div>
            </div>
            <Badge variant={batchDetail.status === 'ACTIVE' ? 'default' : 'secondary'}>
              {batchDetail.status}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-lg border p-3 text-center">
              <div className="text-2xl font-bold text-primary">{batchDetail.totalStudents}</div>
              <p className="text-sm text-muted-foreground">Total Students</p>
            </div>
            <div className="rounded-lg border p-3 text-center">
              <div className="text-2xl font-bold text-green-600">{batchDetail.activeStudents}</div>
              <p className="text-sm text-muted-foreground">Active</p>
            </div>
            <div className="rounded-lg border p-3 text-center">
              <div className="text-2xl font-bold text-red-500">{batchDetail.inactiveStudents}</div>
              <p className="text-sm text-muted-foreground">Inactive</p>
            </div>
            <div className="rounded-lg border p-3 text-center">
              <div className="text-2xl font-bold text-purple-600">{batchDetail.coursesCount}</div>
              <p className="text-sm text-muted-foreground">Courses</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-lg border p-4 md:flex-row">
            {batchDetail.organizationDTO.logoUrl && (
              <img
                src={resolveMediaUrl(batchDetail.organizationDTO.logoUrl)}
                alt={batchDetail.organizationDTO.name}
                className="h-16 w-16 rounded-lg border object-cover"
              />
            )}
            <div className="flex-1">
              <p className="text-xs uppercase text-muted-foreground">Organization</p>
              <p className="text-lg font-semibold">{batchDetail.organizationDTO.name}</p>
              <p className="text-sm text-muted-foreground">
                {batchDetail.organizationDTO.contactPerson}
              </p>
            </div>
            <div className="text-sm text-muted-foreground">
              <p>Email: {batchDetail.organizationDTO.contactEmail}</p>
              <p>Phone: {batchDetail.organizationDTO.contactPhone}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="flex items-center gap-2 text-xl font-semibold">
            <BookOpen className="h-5 w-5" /> Courses in this Batch
          </h2>

          {batchDetail.batchCourseDTOS.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center text-muted-foreground">
                No courses available for this batch yet.
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {batchDetail.batchCourseDTOS.map((course: BatchCourseAnalytics) => (
                <Card key={course.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{course.courseName}</span>
                      <Badge variant="outline">
                        {course.techStacks.map((stack) => stack.name).join(', ') || 'Tech'}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Enrolled</span>
                      <span className="font-semibold">{course.enrolledStudents}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <UserCheck className="h-4 w-4" /> Active
                      </span>
                      <span className="font-semibold text-green-600">{course.activeStudents}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Inactive</span>
                      <span className="font-semibold text-red-500">{course.inactiveStudents}</span>
                    </div>
                    <div className="space-y-1 border-t pt-3 text-xs text-muted-foreground">
                      <p>Quizzes: {course.quizzes}</p>
                      <p>Coding Exercises: {course.codingExercises}</p>
                      <p>Capstone Projects: {course.capstoneProjects}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        <ErrorMessage
          message="Encountered an issue loading this batch?"
          onRetry={refetchDetail}
          className="hidden"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Batch Analytics</h1>
        <div className="flex items-center space-x-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="text-lg font-medium">
            {batchResponse?.totalElements ?? batches.length} Total Batches
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {batches.map((batch: BatchAnalyticsSummary) => (
          <Card
            key={batch.id}
            className="cursor-pointer transition-all duration-200 hover:border-primary/50"
            onClick={() => setSelectedBatchId(batch.id)}
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <GraduationCap className="h-5 w-5" />
                  <span>{batch.name}</span>
                </span>
                <Badge variant={batch.status === 'ACTIVE' ? 'default' : 'secondary'}>
                  {batch.status}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Building2 className="h-4 w-4" />
                  {batch.organizationDTO.name}
                </span>
                <span className="text-xs uppercase">{batch.organizationDTO.type}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  Total Students
                </span>
                <span className="font-semibold">{batch.totalStudents}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <UserCheck className="h-4 w-4" />
                  Active
                </span>
                <span className="font-semibold text-green-600">{batch.activeStudents}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Inactive</span>
                <span className="font-semibold text-red-500">{batch.inactiveStudents}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Courses</span>
                <span className="font-semibold">{batch.coursesCount}</span>
              </div>
              <div className="border-t pt-2 text-xs text-muted-foreground">
                {new Date(batch.startDate).toLocaleDateString()} -{' '}
                {new Date(batch.endDate).toLocaleDateString()}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
