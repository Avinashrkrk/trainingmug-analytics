import { useMutation, useQuery } from '@tanstack/react-query';

import { quizApi } from '@/services/quizService';
import type { QuizAnalytics, QuizStudent } from '@/types/analytics';

export const useQuizAnalytics = (courseId?: number) => {
  return useQuery<QuizAnalytics[]>({
    queryKey: ['quiz-analytics', courseId],
    queryFn: () => quizApi.getQuizAnalytics(courseId as number),
    enabled: !!courseId,
  });
};

export const useQuizStudents = (quizId?: number) => {
  return useQuery<QuizStudent[]>({
    queryKey: ['quiz-students', quizId],
    queryFn: () => quizApi.getQuizStudents(quizId as number),
    enabled: !!quizId,
  });
};

export const useExportQuizCsv = () => {
  return useMutation({
    mutationFn: ({ quizId, quizName }: { quizId: number; quizName: string }) =>
      quizApi.exportCsv(quizId, quizName),
  });
};
