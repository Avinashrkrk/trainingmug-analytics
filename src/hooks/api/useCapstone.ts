import { useMutation, useQuery } from '@tanstack/react-query';

import { capstoneApi } from '@/services/capstoneService';
import type { CapstoneAnalytics, CapstoneStudent } from '@/types/analytics';

export const useCapstoneAnalytics = (courseId?: number) => {
  return useQuery<CapstoneAnalytics[]>({
    queryKey: ['capstone-analytics', courseId],
    queryFn: () => capstoneApi.getCapstoneAnalytics(courseId as number),
    enabled: !!courseId,
  });
};

export const useCapstoneStudents = (capstoneId?: number) => {
  return useQuery<CapstoneStudent[]>({
    queryKey: ['capstone-students', capstoneId],
    queryFn: () => capstoneApi.getCapstoneStudents(capstoneId as number),
    enabled: !!capstoneId,
  });
};

export const useExportCapstoneCsv = () => {
  return useMutation({
    mutationFn: ({ capstoneId, capstoneName }: { capstoneId: number; capstoneName: string }) =>
      capstoneApi.exportCsv(capstoneId, capstoneName),
  });
};
