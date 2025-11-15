export interface Organization {
  id: string;
  name: string;
  type: 'college' | 'company';
  contactPerson: string;
  email: string;
  phone: string;
  onboardedDate: string;
  totalBatches: number;
  totalStudents: number;
  activeStudents: number;
}

export interface Batch {
  id: string;
  name: string;
  organizationId: string;
  organizationName: string;
  startDate: string;
  endDate: string;
  totalStudents: number;
  activeStudents: number;
  courses: string[];
}

export interface Course {
  id: string;
  name: string;
  careerPath: 'fullstack' | 'ai-ml';
  totalQuizzes: number;
  totalCodingExercises: number;
  totalCapstoneProjects: number;
  enrolledStudents: number;
  activeStudents: number;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  contactNumber: string;
  batchId: string;
  batchName: string;
  courseId: string;
  courseName: string;
  enrolledDate: string;
  lastActiveDate: string;
  isActive: boolean;
  quizzesCompleted: number;
  totalQuizzes: number;
  codingExercisesCompleted: number;
  totalCodingExercises: number;
  capstoneProjectsCompleted: number;
  totalCapstoneProjects: number;
  completionPercentage: number;
}

export interface DashboardStats {
  totalOrganizations: number;
  totalBatches: number;
  totalSignupUsers: number;
  totalActiveUsers: number;
  totalInactiveUsers: number;
  totalSales: number;
  monthlyGrowth: number;
}

export interface SalesData {
  month: string;
  revenue: number;
  newOrganizations: number;
  newStudents: number;
}