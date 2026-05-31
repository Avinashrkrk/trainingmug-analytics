import { SUPERADMIN_ANALYTICS } from '@/constants/endpoints';
import apiClient from '@/services/apiClient';
import type { CapstoneAnalytics, CapstoneStudent } from '@/types/analytics';

export const capstoneApi = {
  getCapstoneAnalytics: async (courseId: number): Promise<CapstoneAnalytics[]> => {
    const response = await apiClient.get(SUPERADMIN_ANALYTICS.CAPSTONE.GET_ANALYTICS, {
      params: { courseId },
    });
    return response.data;
  },

  getCapstoneStudents: async (capstoneId: number): Promise<CapstoneStudent[]> => {
    const response = await apiClient.get(SUPERADMIN_ANALYTICS.CAPSTONE.GET_STUDENTS, {
      params: { capstoneId },
    });
    return response.data;
  },

  exportCsv: async (capstoneId: number, capstoneName: string): Promise<void> => {
    const response = await apiClient.get(SUPERADMIN_ANALYTICS.CAPSTONE.EXPORT_CSV, {
      params: { capstoneId },
      responseType: 'blob', // Required for file downloads
    });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;

    const safeName = capstoneName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    link.setAttribute('download', `capstone_analytics_${safeName}.csv`);

    document.body.appendChild(link);
    link.click();

    link.parentNode?.removeChild(link);
    window.URL.revokeObjectURL(url);
  },
};
