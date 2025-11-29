import { ArrowLeft, BookOpen, Code, Eye, Trophy } from 'lucide-react';
import { useState } from 'react';

import ErrorMessage from '@/components/common/ErrorMessage';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import UserDetailsModal from '@/components/modals/UserDetailsModal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useCourseAnalytics, useCourseAnalyticsDetail } from '@/hooks/api/useAnalytics';
import type {
  CourseAnalyticsDetail,
  CourseAnalyticsSummary,
  CourseLearner,
  PaginatedResponse,
} from '@/types/analytics';

const getActivityRate = (course: CourseAnalyticsSummary) => {
  if (!course.totalStudent || course.totalStudent === 0) return 0;
  const rate = Math.round((course.activeStudents / course.totalStudent) * 100);
  return Math.min(rate, 100);
};

const isCourseDetail = (
  course: CourseAnalyticsSummary | CourseAnalyticsDetail,
): course is CourseAnalyticsDetail =>
  !!course && Array.isArray((course as CourseAnalyticsDetail).tm_user);

export default function CourseAnalytics() {
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);

  const [selectedUserRecords, setSelectedUserRecords] = useState<CourseLearner[]>([]);

  const { data, isLoading, isError, refetch } = useCourseAnalytics({
    status: 'ACTIVE',
    sortBy: 'name',
    sortDirection: 'ASC',
    pageIndex: 0,
    pageSize: 50,
  });

  const {
    data: courseDetail,
    isLoading: isCourseDetailLoading,
    isError: isCourseDetailError,
    refetch: refetchCourseDetail,
  } = useCourseAnalyticsDetail(selectedCourseId ?? undefined);

  const handleUserClick = (user: CourseLearner) => {
    setSelectedUserRecords([user]);
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <LoadingSpinner text="Loading course analytics..." />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6">
        <ErrorMessage message="Unable to load course analytics." onRetry={refetch} />
      </div>
    );
  }

  const courseResponse = data as unknown as PaginatedResponse<CourseAnalyticsSummary>;
  const courses = courseResponse?.content ?? [];
  const selectedCourse = courses.find((course) => course.id === selectedCourseId);

  if (selectedCourseId) {
    if (isCourseDetailLoading) {
      return (
        <div className="p-6">
          <LoadingSpinner text="Loading course details..." />
        </div>
      );
    }

    if (isCourseDetailError) {
      return (
        <div className="p-6">
          <ErrorMessage message="Unable to load course details." onRetry={refetchCourseDetail} />
        </div>
      );
    }

    const courseData = courseDetail ?? selectedCourse;
    if (!courseData) {
      return (
        <div className="p-6">
          <ErrorMessage
            message="Course details not found."
            onRetry={() => setSelectedCourseId(null)}
          />
        </div>
      );
    }

    const activityRate = getActivityRate(courseData);
    const advancedMetrics = isCourseDetail(courseData) ? courseData : undefined;
    const learners = isCourseDetail(courseData) ? courseData.tm_user : [];

    return (
      <div className="space-y-6 p-6">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedCourseId(null)}
            className="h-auto p-0 hover:bg-transparent"
          >
            Course Analytics
          </Button>
          <span>/</span>
          <span className="font-medium text-foreground">{selectedCourse?.courseName}</span>
        </div>

        <Button variant="outline" onClick={() => setSelectedCourseId(null)} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Courses
        </Button>

        <Card className="space-y-6 rounded-lg border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">{courseData.courseName}</h1>
              <p className="text-sm text-muted-foreground">
                Tech Stack: {courseData.techStacks.map((stack) => stack.name).join(', ') || 'NA'}
              </p>
            </div>
            <Badge variant="outline" className="px-3 py-1 text-base">
              {activityRate}% Active
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            <div className="rounded-lg border bg-muted/20 p-3 text-center">
              <div className="text-2xl font-bold text-primary">{courseData.totalStudent}</div>
              <p className="text-sm text-muted-foreground">Total Students</p>
            </div>
            <div className="rounded-lg border bg-muted/20 p-3 text-center">
              <div className="text-2xl font-bold text-green-500">{courseData.activeStudents}</div>
              <p className="text-sm text-muted-foreground">Active</p>
            </div>
            <div className="rounded-lg border bg-muted/20 p-3 text-center">
              <div className="text-2xl font-bold text-red-500">{courseData.inactiveStudents}</div>
              <p className="text-sm text-muted-foreground">Inactive</p>
            </div>
            <div className="rounded-lg border bg-muted/20 p-3 text-center">
              <div className="text-2xl font-bold text-purple-500">{courseData.avgCompletion}%</div>
              <p className="text-sm text-muted-foreground">Avg Completion</p>
            </div>
            <div className="rounded-lg border bg-muted/20 p-3 text-center">
              <div className="text-2xl font-bold text-orange-500">{activityRate}%</div>
              <p className="text-sm text-muted-foreground">Activity Rate</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="flex items-center space-x-3 rounded-lg border bg-muted/50 p-4">
              <BookOpen className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Quizzes</p>
                <p className="text-lg font-semibold">{courseData.quizzes}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 rounded-lg border bg-muted/50 p-4">
              <Code className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Coding Exercises</p>
                <p className="text-lg font-semibold">{courseData.codingExercises}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 rounded-lg border bg-muted/50 p-4">
              <Trophy className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">Capstone Projects</p>
                <p className="text-lg font-semibold">{courseData.capstoneProjects}</p>
              </div>
            </div>
          </div>

          {advancedMetrics && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <Card className="border bg-muted/40">
                <CardContent className="pt-4">
                  <p className="mb-1 text-sm text-muted-foreground">Quiz Completion</p>
                  <p className="text-2xl font-bold text-primary">
                    {advancedMetrics.quizCompletion.toFixed(1)}%
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Avg Completed: {advancedMetrics.quizAvgCompleted}
                  </p>
                </CardContent>
              </Card>
              <Card className="border bg-muted/40">
                <CardContent className="pt-4">
                  <p className="mb-1 text-sm text-muted-foreground">Coding Completion</p>
                  <p className="text-2xl font-bold text-green-500">
                    {advancedMetrics.codingCompletion.toFixed(1)}%
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Avg Completed: {advancedMetrics.codingAvgCompleted}
                  </p>
                </CardContent>
              </Card>
              <Card className="border bg-muted/40">
                <CardContent className="pt-4">
                  <p className="mb-1 text-sm text-muted-foreground">Capstone Completion</p>
                  <p className="text-2xl font-bold text-purple-500">
                    {advancedMetrics.capstoneCompletion.toFixed(1)}%
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Avg Completed: {advancedMetrics.capstoneAvgCompleted}
                  </p>
                </CardContent>
              </Card>
            </div>
          )}

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Learners</h2>
              <p className="text-sm text-muted-foreground">{learners.length} total</p>
            </div>
            {learners.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No learners available for this course.
              </p>
            ) : (
              <div className="overflow-x-auto rounded-lg border">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="p-3 text-left font-medium">Name</th>
                      <th className="p-3 text-left font-medium">Status</th>
                      <th className="p-3 text-left font-medium">Progress</th>
                      <th className="p-3 text-left font-medium">Completion</th>
                      <th className="p-3 text-left font-medium">Last Active</th>
                      <th className="p-3 text-right font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {learners.map((learner) => (
                      <tr key={learner.id} className="border-t transition-colors hover:bg-muted/30">
                        <td className="p-3">
                          <div className="font-semibold">{learner.name}</div>
                          <div className="text-xs text-muted-foreground">{learner.email}</div>
                        </td>
                        <td className="p-3">
                          <Badge
                            variant="secondary"
                            className={`uppercase ${learner.status === 'ACTIVE' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}
                          >
                            {learner.status}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <div className="text-xs text-muted-foreground">
                            Quiz: {learner.progress.passedQuizzes}/{learner.progress.totalQuizzes}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Coding: {learner.progress.passedCoding}/{learner.progress.totalCoding}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Capstone: {learner.progress.passedCapstone}/
                            {learner.progress.totalCapstone}
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                              <div
                                className="h-full rounded-full bg-blue-600"
                                style={{ width: `${learner.courseCompletion}%` }}
                              />
                            </div>
                            <span className="text-xs font-semibold">
                              {learner.courseCompletion}%
                            </span>
                          </div>
                        </td>
                        <td className="p-3 text-xs text-muted-foreground">
                          {learner.lastLoggedInDate || '—'}
                        </td>
                        <td className="p-3 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 hover:bg-primary/10 hover:text-primary"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleUserClick(learner);
                            }}
                            title="View Details"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Card>

        <UserDetailsModal
          isOpen={selectedUserRecords.length > 0}
          userRecords={selectedUserRecords}
          onClose={() => setSelectedUserRecords([])}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Course Analytics</h1>
        <div className="flex items-center space-x-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="text-lg font-medium">
            {courseResponse?.totalElements ?? courses.length} Total Courses
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {courses.map((course) => {
          const activityRate = getActivityRate(course);
          const techStackName = course.techStacks?.[0]?.name || 'General';

          return (
            <Card
              key={course.id}
              className="cursor-pointer transition-all duration-200 hover:border-primary/50"
              onClick={() => setSelectedCourseId(course.id)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="h-5 w-5 text-muted-foreground" />
                    <span className="text-lg font-semibold">{course.courseName}</span>
                  </div>
                  <Badge variant="secondary" className="px-2 py-0.5 text-xs font-normal capitalize">
                    {techStackName}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-6 pt-2">
                <div className="grid grid-cols-3 text-center">
                  <div>
                    <div className="text-xl font-bold text-blue-500">{course.totalStudent}</div>
                    <div className="mt-1 text-xs text-muted-foreground">Total</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-green-500">{course.activeStudents}</div>
                    <div className="mt-1 text-xs text-muted-foreground">Active</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-purple-500">{course.avgCompletion}%</div>
                    <div className="mt-1 text-xs text-muted-foreground">Avg Complete</div>
                  </div>
                </div>

                <div className="h-px w-full bg-border" />

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Quizzes:</span>
                    <span className="font-semibold">{course.quizzes}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Coding Exercises:</span>
                    <span className="font-semibold">{course.codingExercises}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Capstone Projects:</span>
                    <span className="font-semibold">{course.capstoneProjects}</span>
                  </div>
                </div>

                <div className="h-px w-full bg-border" />

                <div className="flex items-center justify-between pt-1">
                  <span className="text-sm text-muted-foreground">Activity Rate:</span>
                  <span
                    className={`text-sm font-bold ${activityRate > 0 ? 'text-green-500' : 'text-muted-foreground'}`}
                  >
                    {activityRate}%
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
