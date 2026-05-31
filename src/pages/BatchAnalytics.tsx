import {
  ArrowLeft,
  BookOpen,
  Building2,
  Code,
  FileText,
  GraduationCap,
  Mail,
  Phone,
  Trophy,
  UserCheck,
  Users,
} from 'lucide-react';
import { useState } from 'react';

import ErrorMessage from '@/components/common/ErrorMessage';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import CapstoneAnalyticsView from '@/components/modals/CapstoneAnalyticsView';
import CodingAnalyticsView from '@/components/modals/CodingAnalyticsView';
import QuizAnalyticsView from '@/components/modals/QuizAnalyticsView';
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

type ActiveModule = 'overview' | 'quizzes' | 'coding' | 'capstone' | 'assignments';

export default function BatchAnalytics() {
  const [selectedBatchId, setSelectedBatchId] = useState<number | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<BatchCourseAnalytics | null>(null);
  const [activeModule, setActiveModule] = useState<ActiveModule>('overview');

  const { data, isLoading, isError, refetch } = useBatchAnalytics({
    sortBy: 'name',
    sortDirection: 'ASC',
    pageIndex: 0,
    pageSize: 30,
  });

  const {
    data: batchDetail,
    isLoading: isDetailLoading,
    refetch: _refetchDetail,
  } = useBatchAnalyticsDetail(selectedBatchId ?? undefined);

  if (isLoading)
    return (
      <div className="p-6">
        <LoadingSpinner text="Loading batch analytics..." />
      </div>
    );
  if (isError)
    return (
      <div className="p-6">
        <ErrorMessage message="Unable to load batch analytics." onRetry={refetch} />
      </div>
    );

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

    if (selectedCourse && activeModule !== 'overview') {
      return (
        <div className="w-full p-6 pb-20 duration-300 animate-in fade-in">
          {activeModule === 'quizzes' && (
            <QuizAnalyticsView
              courseId={selectedCourse.id}
              courseName={selectedCourse.courseName}
              onBack={() => setActiveModule('overview')}
            />
          )}
          {activeModule === 'coding' && (
            <CodingAnalyticsView
              courseId={selectedCourse.id}
              courseName={selectedCourse.courseName}
              onBack={() => setActiveModule('overview')}
            />
          )}
          {activeModule === 'capstone' && (
            <CapstoneAnalyticsView
              courseId={selectedCourse.id}
              courseName={selectedCourse.courseName}
              onBack={() => setActiveModule('overview')}
            />
          )}
        </div>
      );
    }

    if (selectedCourse) {
      return (
        <div className="space-y-6 p-6 pb-20 duration-300 animate-in fade-in">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedBatchId(null);
                setSelectedCourse(null);
                setActiveModule('overview');
              }}
              className="h-auto p-0 hover:bg-transparent"
            >
              Batch Analytics
            </Button>
            <span>/</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedCourse(null);
                setActiveModule('overview');
              }}
              className="h-auto p-0 hover:bg-transparent"
            >
              {batchDetail.name}
            </Button>
            <span>/</span>
            <span className="font-medium text-foreground">{selectedCourse.courseName}</span>
          </div>

          <Button
            variant="outline"
            onClick={() => {
              setSelectedCourse(null);
              setActiveModule('overview');
            }}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to {batchDetail.name}
          </Button>

          <Card className="space-y-8 border bg-card p-8">
            <div className="flex flex-col justify-between gap-4 border-b pb-6 md:flex-row md:items-start">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">{selectedCourse.courseName}</h1>
                <div className="mt-4 flex gap-2">
                  {selectedCourse.techStacks.map((stack) => (
                    <Badge
                      key={stack.id}
                      variant="secondary"
                      className="px-3 py-1 text-sm font-medium"
                    >
                      {stack.name}
                    </Badge>
                  ))}
                  {selectedCourse.techStacks.length === 0 && (
                    <Badge variant="outline" className="px-3 py-1 text-sm">
                      General
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h2 className="mb-4 text-lg font-semibold">Learner Statistics</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="rounded-xl border bg-muted/20 p-6 text-center">
                  <div className="mb-1 text-4xl font-bold text-primary">
                    {selectedCourse.enrolledStudents}
                  </div>
                  <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                    Total Enrolled
                  </p>
                </div>
                <div className="rounded-xl border bg-muted/20 p-6 text-center">
                  <div className="mb-1 text-4xl font-bold text-emerald-500">
                    {selectedCourse.activeStudents}
                  </div>
                  <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                    Active Students
                  </p>
                </div>
                <div className="rounded-xl border bg-muted/20 p-6 text-center">
                  <div className="mb-1 text-4xl font-bold text-red-500">
                    {selectedCourse.inactiveStudents}
                  </div>
                  <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                    Inactive Students
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="mb-4 text-lg font-semibold">Course Modules Analysis</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Button
                  variant="outline"
                  className="flex h-auto flex-col items-center justify-center gap-4 py-8 shadow-sm transition-all hover:border-blue-500/50 hover:bg-blue-500/5"
                  onClick={() => setActiveModule('quizzes')}
                >
                  <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900/30">
                    <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold">Quizzes</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {selectedCourse.quizzes} Items
                    </div>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="flex h-auto flex-col items-center justify-center gap-4 py-8 shadow-sm transition-all hover:border-emerald-500/50 hover:bg-emerald-500/5"
                  onClick={() => setActiveModule('coding')}
                >
                  <div className="rounded-full bg-emerald-100 p-3 dark:bg-emerald-900/30">
                    <Code className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold">Coding Exercises</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {selectedCourse.codingExercises} Items
                    </div>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="flex h-auto flex-col items-center justify-center gap-4 py-8 shadow-sm transition-all hover:border-purple-500/50 hover:bg-purple-500/5"
                  onClick={() => setActiveModule('capstone')}
                >
                  <div className="rounded-full bg-purple-100 p-3 dark:bg-purple-900/30">
                    <Trophy className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold">Capstone Projects</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {selectedCourse.capstoneProjects} Items
                    </div>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="flex h-auto flex-col items-center justify-center gap-4 py-8 shadow-sm transition-all hover:border-orange-500/50 hover:bg-orange-500/5"
                  onClick={() => setActiveModule('assignments')}
                >
                  <div className="rounded-full bg-orange-100 p-3 dark:bg-orange-900/30">
                    <FileText className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold">Assignments</div>
                    <div className="mt-1 text-sm text-muted-foreground">Coming Soon</div>
                  </div>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      );
    }

    return (
      <div className="space-y-6 p-6 duration-300 animate-in fade-in">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedBatchId(null)}
            className="h-auto p-0 hover:bg-transparent"
          >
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
            <div className="rounded-lg border bg-muted/10 p-3 text-center">
              <div className="text-2xl font-bold text-primary">{batchDetail.totalStudents}</div>
              <p className="text-sm text-muted-foreground">Total Students</p>
            </div>
            <div className="rounded-lg border bg-muted/10 p-3 text-center">
              <div className="text-2xl font-bold text-green-600">{batchDetail.activeStudents}</div>
              <p className="text-sm text-muted-foreground">Active</p>
            </div>
            <div className="rounded-lg border bg-muted/10 p-3 text-center">
              <div className="text-2xl font-bold text-red-500">{batchDetail.inactiveStudents}</div>
              <p className="text-sm text-muted-foreground">Inactive</p>
            </div>
            <div className="rounded-lg border bg-muted/10 p-3 text-center">
              <div className="text-2xl font-bold text-purple-600">{batchDetail.coursesCount}</div>
              <p className="text-sm text-muted-foreground">Courses</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-lg border p-4 md:flex-row">
            {batchDetail.organizationDTO.logoUrl && (
              <img
                src={resolveMediaUrl(batchDetail.organizationDTO.logoUrl)}
                alt={batchDetail.organizationDTO.name}
                className="h-16 w-16 rounded-lg border bg-background object-cover"
              />
            )}
            <div className="flex-1">
              <p className="text-xs uppercase text-muted-foreground">Organization</p>
              <p className="text-lg font-semibold">{batchDetail.organizationDTO.name}</p>
              <p className="text-sm text-muted-foreground">
                {batchDetail.organizationDTO.contactPerson}
              </p>
            </div>
            <div className="rounded-lg border bg-muted/20 p-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" /> {batchDetail.organizationDTO.contactEmail}
              </p>
              <p className="mt-1 flex items-center gap-2">
                <Phone className="h-4 w-4" /> {batchDetail.organizationDTO.contactPhone}
              </p>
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
                <Card
                  key={course.id}
                  className="cursor-pointer transition-all duration-200 hover:border-primary/50 hover:shadow-sm"
                  onClick={() => setSelectedCourse(course)}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="truncate pr-4" title={course.courseName}>
                        {course.courseName}
                      </span>
                      <Badge variant="outline" className="flex-shrink-0">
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
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Users className="h-4 w-4" /> Inactive
                      </span>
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
                  <span className="max-w-[180px] truncate" title={batch.name}>
                    {batch.name}
                  </span>
                </span>
                <Badge variant={batch.status === 'ACTIVE' ? 'default' : 'secondary'}>
                  {batch.status}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="flex items-center gap-2 truncate pr-2 text-sm text-muted-foreground">
                  <Building2 className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate" title={batch.organizationDTO.name}>
                    {batch.organizationDTO.name}
                  </span>
                </span>
                <span className="flex-shrink-0 rounded-md bg-muted px-2 py-0.5 text-[10px] font-medium uppercase">
                  {batch.organizationDTO.type}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" /> Total Students
                </span>
                <span className="font-semibold">{batch.totalStudents}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <UserCheck className="h-4 w-4" /> Active
                </span>
                <span className="font-semibold text-green-600">{batch.activeStudents}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="pl-6 text-sm text-muted-foreground">Inactive</span>
                <span className="font-semibold text-red-500">{batch.inactiveStudents}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <BookOpen className="h-4 w-4" /> Courses
                </span>
                <span className="font-semibold">{batch.coursesCount}</span>
              </div>
              <div className="flex justify-between border-t pt-3 text-xs text-muted-foreground">
                <span>Start: {new Date(batch.startDate).toLocaleDateString()}</span>
                <span>End: {new Date(batch.endDate).toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
