import { SUPERADMIN_ANALYTICS } from '@/constants/endpoints';
import apiClient from '@/services/apiClient';
import type { QuizAnalytics, QuizStudent } from '@/types/analytics';

export const quizApi = {
  getQuizAnalytics: async (courseId: number): Promise<QuizAnalytics[]> => {
    const response = await apiClient.get(SUPERADMIN_ANALYTICS.QUIZ.GET_ANALYTICS, {
      params: { courseId },
    });
    return response.data;
  },

  getQuizStudents: async (quizId: number): Promise<QuizStudent[]> => {
    const response = await apiClient.get(SUPERADMIN_ANALYTICS.QUIZ.GET_STUDENTS, {
      params: { quizId },
    });
    return response.data;
  },

  exportCsv: async (quizId: number, quizName: string): Promise<void> => {
    const response = await apiClient.get(SUPERADMIN_ANALYTICS.QUIZ.EXPORT_CSV, {
      params: { quizId },
      responseType: 'blob',
    });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    const safeName = quizName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    link.setAttribute('download', `quiz_analytics_${safeName}.csv`);
    document.body.appendChild(link);
    link.click();
    link.parentNode?.removeChild(link);
    window.URL.revokeObjectURL(url);
  },
};
