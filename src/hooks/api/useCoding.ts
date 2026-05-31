import { useMutation, useQuery } from '@tanstack/react-query';

import { codingApi } from '@/services/codingService';
import type { CodingAnalytics, CodingStudent, ExerciseType } from '@/types/analytics';

export const useCodingAnalytics = (courseId?: number) => {
  return useQuery<CodingAnalytics[]>({
    queryKey: ['coding-analytics', courseId],
    queryFn: () => codingApi.getCodingAnalytics(courseId as number),
    enabled: !!courseId,
  });
};

export const useCodingStudents = (exerciseId?: number, exerciseType?: ExerciseType) => {
  return useQuery<CodingStudent[]>({
    queryKey: ['coding-students', exerciseId, exerciseType],
    queryFn: () => codingApi.getCodingStudents(exerciseId as number, exerciseType as ExerciseType),
    enabled: !!exerciseId && !!exerciseType,
  });
};

export const useExportCodingCsv = () => {
  return useMutation({
    mutationFn: ({
      exerciseId,
      exerciseType,
      exerciseName,
    }: {
      exerciseId: number;
      exerciseType: ExerciseType;
      exerciseName: string;
    }) => codingApi.exportCsv(exerciseId, exerciseType, exerciseName),
  });
};
