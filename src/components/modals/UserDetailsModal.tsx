import {
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code,
  Layers,
  Trophy,
  User,
} from 'lucide-react';
import { useEffect, useState } from 'react';

import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { useUserAnalyticsDetail } from '@/hooks/api/useAnalytics';
import type { CourseLearner } from '@/types/analytics';

interface UserDetailsModalProps {
  userRecords: CourseLearner[];
  isOpen: boolean;
  onClose: () => void;
}

const formatDate = (date?: string) => {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const calculatePercent = (passed: number, total: number) => {
  if (!total || total === 0) return 0;
  return Math.round((passed / total) * 100);
};

export default function UserDetailsModal({ userRecords, isOpen, onClose }: UserDetailsModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (isOpen) setCurrentIndex(0);
  }, [isOpen, userRecords]);

  const activeSummaryRecord = userRecords?.[currentIndex];

  const { data: detailData, isLoading: isDetailLoading } = useUserAnalyticsDetail(
    activeSummaryRecord?.id,
    activeSummaryRecord?.courseName,
  );

  if (!userRecords || userRecords.length === 0) return null;

  const totalCourses = userRecords.length;

  const displayData = detailData || activeSummaryRecord;

  const profile = activeSummaryRecord;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalCourses);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalCourses) % totalCourses);
  };

  const stats = displayData?.progress || {
    passedQuizzes: 0,
    totalQuizzes: 0,
    passedCoding: 0,
    totalCoding: 0,
    passedCapstone: 0,
    totalCapstone: 0,
  };

  const quizPct = calculatePercent(stats.passedQuizzes, stats.totalQuizzes);
  const codePct = calculatePercent(stats.passedCoding, stats.totalCoding);
  const capstonePct = calculatePercent(stats.passedCapstone, stats.totalCapstone);

  const batchNames =
    detailData?.batchCourseProjections?.map((b) => b.batchName).join(', ') || 'No Batch';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="flex max-h-[90vh] max-w-3xl flex-col gap-0 border-border/40 p-0 shadow-2xl">
        <DialogHeader className="flex-shrink-0 border-b bg-muted/10 px-6 py-4">
          <DialogTitle className="flex items-center gap-2 text-xl">
            <User className="h-5 w-5 text-primary" />
            <span>Learner Details</span>
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <Card className="border-border/50 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base text-muted-foreground">
                <User className="h-4 w-4" /> Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Name
                </span>
                <div className="flex items-center gap-2 text-base font-medium">{profile.name}</div>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Email
                </span>
                <div className="flex items-center gap-2 break-all text-base font-medium">
                  {profile.email}
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Phone
                </span>
                <div className="flex items-center gap-2 text-base font-medium">
                  {profile.phone || '—'}
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Status
                </span>
                <div>
                  <Badge
                    variant={profile.status === 'ACTIVE' ? 'default' : 'destructive'}
                    className="px-3 py-0.5 text-xs font-semibold"
                  >
                    {profile.status}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Enrolled Courses ({totalCourses})
              </span>
            </div>

            {totalCourses > 1 && (
              <div className="flex items-center gap-2 rounded-lg border bg-muted/30 p-1">
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handlePrev}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="w-16 text-center text-xs font-medium">
                  {currentIndex + 1} of {totalCourses}
                </span>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleNext}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          {isDetailLoading ? (
            <div className="flex h-64 items-center justify-center rounded-xl border bg-muted/10">
              <LoadingSpinner text="Fetching course details..." />
            </div>
          ) : (
            <div
              className="grid grid-cols-1 gap-6 duration-300 animate-in fade-in slide-in-from-right-4"
              key={currentIndex}
            >
              <Card className="border-border/50 bg-gradient-to-br from-card to-muted/20 shadow-sm">
                <CardHeader className="border-b border-border/40 pb-3">
                  <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                    <div>
                      <CardTitle className="text-lg text-primary">
                        {displayData.courseName}
                      </CardTitle>
                      <div className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground">
                        <Layers className="w-3.8 h-3.8" />
                        <span className="font-medium text-card-foreground">Batch: </span>
                        {batchNames}
                      </div>
                    </div>
                    <Badge variant="outline" className="h-fit w-fit bg-background/50 py-1">
                      Enrolled: {formatDate(displayData.enrolled_Date)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-blue-500/10 p-2.5 text-blue-600 dark:text-blue-400">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Enrolled Date</p>
                      <p className="text-sm font-semibold">
                        {formatDate(displayData.enrolled_Date)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-orange-500/10 p-2.5 text-orange-600 dark:text-orange-400">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Last Active</p>
                      <p className="text-sm font-semibold">
                        {formatDate(displayData.lastLoggedInDate)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base text-muted-foreground">
                    Progress Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <div className="mb-2 flex items-end justify-between">
                      <span className="text-sm font-semibold">Overall Completion</span>
                      <span className="text-xl font-bold text-primary">
                        {Math.round(displayData.courseCompletion)}%
                      </span>
                    </div>
                    <Progress value={displayData.courseCompletion} className="h-3 rounded-full" />
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border bg-muted/30 p-4 text-center transition-colors hover:bg-muted/50">
                      <div className="mb-1 rounded-full bg-purple-500/15 p-2 text-purple-600 dark:text-purple-400">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <div className="text-2xl font-bold">
                        {stats.passedQuizzes}
                        <span className="text-base font-normal text-muted-foreground">
                          /{stats.totalQuizzes}
                        </span>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Quizzes
                      </span>
                      <div className="mt-2 w-full">
                        <div className="mb-1 flex justify-between text-[10px] text-muted-foreground">
                          <span>Progress</span>
                          <span>{quizPct}%</span>
                        </div>
                        <Progress value={quizPct} className="h-1.5" />
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border bg-muted/30 p-4 text-center transition-colors hover:bg-muted/50">
                      <div className="mb-1 rounded-full bg-blue-500/15 p-2 text-blue-600 dark:text-blue-400">
                        <Code className="h-5 w-5" />
                      </div>
                      <div className="text-2xl font-bold">
                        {stats.passedCoding}
                        <span className="text-base font-normal text-muted-foreground">
                          /{stats.totalCoding}
                        </span>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Coding
                      </span>
                      <div className="mt-2 w-full">
                        <div className="mb-1 flex justify-between text-[10px] text-muted-foreground">
                          <span>Progress</span>
                          <span>{codePct}%</span>
                        </div>
                        <Progress value={codePct} className="h-1.5" />
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border bg-muted/30 p-4 text-center transition-colors hover:bg-muted/50">
                      <div className="mb-1 rounded-full bg-amber-500/15 p-2 text-amber-600 dark:text-amber-400">
                        <Trophy className="h-5 w-5" />
                      </div>
                      <div className="text-2xl font-bold">
                        {stats.passedCapstone}
                        <span className="text-base font-normal text-muted-foreground">
                          /{stats.totalCapstone}
                        </span>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Capstone
                      </span>
                      <div className="mt-2 w-full">
                        <div className="mb-1 flex justify-between text-[10px] text-muted-foreground">
                          <span>Progress</span>
                          <span>{capstonePct}%</span>
                        </div>
                        <Progress value={capstonePct} className="h-1.5" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
