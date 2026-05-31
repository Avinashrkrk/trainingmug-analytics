import { ArrowLeft, CheckCircle2, Code, Download, UserCheck, Users, XCircle } from 'lucide-react';
import { useState } from 'react';

import ErrorMessage from '@/components/common/ErrorMessage';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useCodingAnalytics, useCodingStudents, useExportCodingCsv } from '@/hooks/api/useCoding';
import type { CodingAnalytics } from '@/types/analytics';

interface CodingAnalyticsProps {
  courseId: number;
  courseName: string;
  onBack: () => void;
}

export default function CodingAnalyticsView({
  courseId,
  courseName,
  onBack,
}: CodingAnalyticsProps) {
  const [selectedExercise, setSelectedExercise] = useState<CodingAnalytics | null>(null);

  const {
    data: exercises,
    isLoading: isExercisesLoading,
    isError: isExercisesError,
    refetch: refetchExercises,
  } = useCodingAnalytics(courseId);

  const {
    data: students,
    isLoading: isStudentsLoading,
    isError: isStudentsError,
    refetch: refetchStudents,
  } = useCodingStudents(selectedExercise?.exerciseId, selectedExercise?.exerciseType);

  const exportCsvMutation = useExportCodingCsv();

  const handleExport = async () => {
    if (!selectedExercise) return;
    try {
      await exportCsvMutation.mutateAsync({
        exerciseId: selectedExercise.exerciseId,
        exerciseType: selectedExercise.exerciseType,
        exerciseName: selectedExercise.exerciseName,
      });
    } catch (error) {
      console.error('Failed to export CSV', error);
    }
  };

  if (isExercisesLoading)
    return (
      <div className="p-6">
        <LoadingSpinner text="Loading coding exercises..." />
      </div>
    );
  if (isExercisesError)
    return (
      <div className="p-6">
        <ErrorMessage message="Unable to load coding exercises." onRetry={refetchExercises} />
      </div>
    );

  if (selectedExercise) {
    return (
      <div className="space-y-6 duration-300 animate-in fade-in">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="h-auto p-0 hover:bg-transparent"
          >
            {courseName}
          </Button>
          <span>/</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedExercise(null)}
            className="h-auto p-0 hover:bg-transparent"
          >
            Coding Exercises
          </Button>
          <span>/</span>
          <span className="font-medium text-foreground">{selectedExercise.exerciseName}</span>
        </div>

        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => setSelectedExercise(null)}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Exercises
          </Button>
          <Button
            onClick={handleExport}
            disabled={exportCsvMutation.isPending || !students || students.length === 0}
            className="bg-emerald-600 text-white hover:bg-emerald-700"
          >
            {exportCsvMutation.isPending ? (
              <LoadingSpinner className="mr-2 h-4 w-4 text-white" />
            ) : (
              <Download className="mr-2 h-4 w-4" />
            )}
            Export CSV
          </Button>
        </div>

        <Card>
          <CardHeader className="border-b bg-muted/20">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <CardTitle className="text-xl font-bold">
                    {selectedExercise.exerciseName}
                  </CardTitle>
                  <Badge
                    variant={selectedExercise.exerciseType === 'CODING' ? 'default' : 'secondary'}
                    className="text-xs"
                  >
                    {selectedExercise.exerciseType}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">Student Performance Overview</p>
              </div>
              <div className="flex gap-4">
                <div className="rounded-lg border bg-background px-4 py-2 text-center">
                  <p className="text-2xl font-bold text-primary">
                    {selectedExercise.totalEnrolledStudents}
                  </p>
                  <p className="mt-1 text-xs uppercase text-muted-foreground">Enrolled</p>
                </div>
                <div className="rounded-lg border bg-background px-4 py-2 text-center">
                  <p className="text-2xl font-bold text-emerald-500">
                    {selectedExercise.completedCount}
                  </p>
                  <p className="mt-1 text-xs uppercase text-muted-foreground">Completed</p>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {isStudentsLoading ? (
              <div className="p-10">
                <LoadingSpinner text="Loading student data..." />
              </div>
            ) : isStudentsError ? (
              <div className="p-6">
                <ErrorMessage message="Failed to load students." onRetry={refetchStudents} />
              </div>
            ) : !students || students.length === 0 ? (
              <div className="p-10 text-center text-muted-foreground">
                No students found for this exercise.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead className="w-[300px]">Student</TableHead>
                      <TableHead className="text-center">Score</TableHead>
                      <TableHead className="text-center">Attempts</TableHead>
                      <TableHead className="text-center">Rank</TableHead>
                      <TableHead className="text-center">Status</TableHead>
                      <TableHead className="text-center">Passed</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student) => (
                      <TableRow key={student.id} className="hover:bg-muted/30">
                        <TableCell>
                          <div className="font-medium">{student.name}</div>
                          <div className="text-xs text-muted-foreground">{student.email}</div>
                        </TableCell>
                        <TableCell className="text-center font-bold">
                          {student.completed ? `${Number(student.score).toFixed(1)}%` : '-'}
                        </TableCell>
                        <TableCell className="text-center">{student.noOfAttempts}</TableCell>
                        <TableCell className="text-center">
                          {student.leaderBoardRank ? (
                            <Badge
                              variant="outline"
                              className="border-amber-200 bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400"
                            >
                              #{student.leaderBoardRank}
                            </Badge>
                          ) : (
                            '-'
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          {student.completed ? (
                            <Badge
                              variant="secondary"
                              className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                            >
                              Completed
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-muted-foreground">
                              Pending
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          {student.completed ? (
                            student.passed ? (
                              <div className="flex items-center justify-center text-emerald-500">
                                <CheckCircle2 className="h-5 w-5" aria-label="Passed" />
                              </div>
                            ) : (
                              <div className="flex items-center justify-center text-red-500">
                                <XCircle className="h-5 w-5" aria-label="Failed" />
                              </div>
                            )
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 duration-300 animate-in fade-in">
      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="h-auto p-0 hover:bg-transparent"
        >
          {courseName}
        </Button>
        <span>/</span>
        <span className="font-medium text-foreground">Coding Exercises</span>
      </div>

      <Button variant="outline" onClick={onBack} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Course Details
      </Button>

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-bold">
            <Code className="h-6 w-6 text-emerald-500" />
            Coding Analytics
          </h2>
          <p className="mt-1 text-muted-foreground">
            Select an exercise to view detailed student performance
          </p>
        </div>
        <Badge variant="secondary" className="px-3 py-1 text-sm">
          {exercises?.length || 0} Exercises
        </Badge>
      </div>

      {!exercises || exercises.length === 0 ? (
        <Card>
          <CardContent className="p-10 text-center text-muted-foreground">
            No coding exercises found for this course.
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {exercises.map((exercise) => {
            const completionPercentage =
              exercise.totalEnrolledStudents > 0
                ? Math.round((exercise.completedCount / exercise.totalEnrolledStudents) * 100)
                : 0;

            return (
              <Card
                key={exercise.exerciseId}
                className="flex cursor-pointer flex-col transition-all duration-200 hover:border-emerald-500/50 hover:shadow-md"
                onClick={() => setSelectedExercise(exercise)}
              >
                <CardHeader className="border-b bg-muted/10 pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle
                      className="line-clamp-2 flex-1 text-base leading-snug"
                      title={exercise.exerciseName}
                    >
                      {exercise.exerciseName}
                    </CardTitle>
                    <Badge
                      variant={exercise.exerciseType === 'CODING' ? 'default' : 'secondary'}
                      className="px-1.5 py-0 text-[10px]"
                    >
                      {exercise.exerciseType}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between space-y-4 pt-4">
                  <div className="flex justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" /> Enrolled
                    </div>
                    <span className="font-bold">{exercise.totalEnrolledStudents}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <UserCheck className="h-4 w-4 text-emerald-500" /> Completed
                      </span>
                      <span className="font-semibold text-emerald-600">
                        {exercise.completedStudents}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                        style={{ width: `${completionPercentage}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex justify-between pt-2 text-sm">
                    <span className="text-muted-foreground">Pending</span>
                    <span className="font-semibold text-red-500">{exercise.pendingStudents}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
