import { SUPERADMIN_ANALYTICS } from '@/constants/endpoints';
import apiClient from '@/services/apiClient';
import type { CodingAnalytics, CodingStudent, ExerciseType } from '@/types/analytics';

export const codingApi = {
  getCodingAnalytics: async (courseId: number): Promise<CodingAnalytics[]> => {
    const response = await apiClient.get(SUPERADMIN_ANALYTICS.CODING.GET_ANALYTICS, {
      params: { courseId },
    });
    return response.data;
  },

  getCodingStudents: async (
    exerciseId: number,
    exerciseType: ExerciseType,
  ): Promise<CodingStudent[]> => {
    const response = await apiClient.get(SUPERADMIN_ANALYTICS.CODING.GET_STUDENTS, {
      params: { exerciseId, exerciseType },
    });
    return response.data;
  },

  exportCsv: async (
    exerciseId: number,
    exerciseType: ExerciseType,
    exerciseName: string,
  ): Promise<void> => {
    const response = await apiClient.get(SUPERADMIN_ANALYTICS.CODING.EXPORT_CSV, {
      params: { exerciseId, exerciseType },
      responseType: 'blob',
    });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;

    const safeName = exerciseName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    link.setAttribute('download', `coding_analytics_${exerciseType.toLowerCase()}_${safeName}.csv`);

    document.body.appendChild(link);
    link.click();

    link.parentNode?.removeChild(link);
    window.URL.revokeObjectURL(url);
  },
};
