export interface SortMetadata {
  empty: boolean;
  sorted: boolean;
  unsorted: boolean;
}

export interface PageableMetadata {
  pageNumber: number;
  pageSize: number;
  sort: SortMetadata;
  offset: number;
  unpaged: boolean;
  paged: boolean;
}

export interface PaginatedResponse<T> {
  content: T[];
  pageable: PageableMetadata;
  last: boolean;
  totalElements: number;
  totalPages: number;
  first: boolean;
  size: number;
  number: number;
  sort: SortMetadata;
  numberOfElements: number;
  empty: boolean;
}

export type SortDirection = 'ASC' | 'DESC';

export interface OrganizationAnalytics {
  id: number;
  name: string;
  type: 'COLLEGE' | 'COMPANY';
  logoUrl: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  onboardedDate: string;
  totalBatches: number;
  totalStudents: number;
  activeStudents: number;
  activityRate: number;
}

export interface CourseTechStack {
  id: number;
  name: string;
  logoUrl: string;
}

export interface CourseAnalyticsSummary {
  id: number;
  courseName: string;
  techStacks: CourseTechStack[];
  avgCompletion: number;
  totalStudent: number;
  activeStudents: number;
  inactiveStudents: number;
  quizzes: number;
  codingExercises: number;
  capstoneProjects: number;
  activityRate: number;
}

export interface CourseLearnerProgress {
  totalQuizzes: number;
  totalCoding: number;
  totalCapstone: number;
  passedQuizzes: number;
  passedCoding: number;
  passedCapstone: number;
}

export interface CourseLearner {
  id: number;
  name: string;
  email: string;
  phone: string;
  courseName: string;
  lastLoggedInDate: string;
  status: 'ACTIVE' | 'INACTIVE' | 'INVALIDATED' | 'CREATED';
  progress: CourseLearnerProgress;
  courseCompletion: number;
  enrolled_Date: string;
}

export interface CourseAnalyticsDetail extends CourseAnalyticsSummary {
  quizAvgCompleted: number;
  quizCompletion: number;
  codingAvgCompleted: number;
  codingCompletion: number;
  capstoneAvgCompleted: number;
  capstoneCompletion: number;
  tm_user: CourseLearner[];
}

export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'INVALIDATED' | 'CREATED';

export interface UserCompletionRateDistribution {
  zeroToTwentyCount: number;
  twentyOneToFortyCount: number;
  fortyOneToSixtyCount: number;
  sixtyOneToEightyCount: number;
  eightyOneToHundredCount: number;
}

export interface UserCourseEnrollment {
  id: number;
  courseName: string;
  totalStudents: number;
  activeStudents: number;
}

export interface BatchCourseProjection {
  id: number;
  batchName: string;
}

export interface UserAnalyticsOverview {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  activityRate: number;
  averageCompletion: number;
  completionRateDTO: UserCompletionRateDistribution;
  courseEnrollmentDTO: UserCourseEnrollment[];
  tm_user: CourseLearner[];
}

export interface UserAnalyticsDetail extends CourseLearner {
  batchCourseProjections: BatchCourseProjection[];
  quizCompletion: number;
  codingCompletion: number;
  capstoneCompletion: number;
}

export interface BatchOrganizationInfo {
  id: number;
  name: string;
  type: 'COLLEGE' | 'COMPANY';
  logoUrl: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  onboardedDate: string;
  totalBatches: number;
  totalStudents: number;
  activeStudents: number;
  activityRate: number;
}

export interface BatchCourseAnalytics {
  id: number;
  courseName: string;
  techStacks: CourseTechStack[];
  enrolledStudents: number;
  activeStudents: number;
  inactiveStudents: number;
  quizzes: number;
  codingExercises: number;
  capstoneProjects: number;
}

export interface BatchAnalyticsSummary {
  id: number;
  name: string;
  profilePictureUrl: string;
  startDate: string;
  endDate: string;
  status: string;
  totalStudents: number;
  activeStudents: number;
  inactiveStudents: number;
  coursesCount: number;
  organizationDTO: BatchOrganizationInfo;
  batchCourseDTOS: BatchCourseAnalytics[];
  createdAt: string;
}

export type BatchAnalyticsDetail = BatchAnalyticsSummary;

export interface RecentOrgDTO {
  id: number;
  name: string;
  type: 'COLLEGE' | 'COMPANY';
  logoUrl: string;
  contactPerson: string;
  totalStudents: number;
  onboardedDate: string;
}

export interface RecentBatchDTO {
  id: number;
  batchName: string;
  profilePictureUrl: string;
  totalStudents: number;
  activeStudents: number;
  orgName: string;
}

export interface StudentsPerMonthCount {
  Jan: number;
  Feb: number;
  Mar: number;
  Apr: number;
  May: number;
  Jun: number;
  Jul: number;
  Aug: number;
  Sep: number;
  Oct: number;
  Nov: number;
  Dec: number;
}

export interface DashboardAnalytics {
  totalOrg: number;
  orgInThisMonth: number;
  totalBatches: number;
  batchesInThisMonth: number;
  totalUsers: number;
  usersInThisWeek: number;
  activeUsers: number;
  inactiveUsers: number;
  activityRate: number;
  collegeTypePercentage: number;
  companyTypePercentage: number;
  recentOrgDTOS: RecentOrgDTO[];
  recentBatchesDTOS: RecentBatchDTO[];
  studentsPerMonthCount: StudentsPerMonthCount;
}

export interface QuizAnalytics {
  quizId: number;
  quizName: string;
  completedStudents: string;
  completedCount: number;
  pendingStudents: string;
  pendingCount: number;
  totalEnrolledStudents: number;
}

export interface QuizStudent {
  id: number;
  name: string;
  email: string;
  completed: boolean;
  score: number;
  leaderBoardRank: number | null;
  noOfAttempts: number;
  passed: boolean;
}

export type ExerciseType = 'CODING' | 'HTML';

export interface CodingAnalytics {
  exerciseId: number;
  exerciseName: string;
  exerciseType: ExerciseType;
  completedStudents: string;
  completedCount: number;
  pendingStudents: string;
  pendingCount: number;
  totalEnrolledStudents: number;
}

export interface CodingStudent {
  id: number;
  name: string;
  email: string;
  completed: boolean;
  score: number;
  leaderBoardRank: number | null;
  noOfAttempts: number;
  passed: boolean;
}

export interface CapstoneAnalytics {
  capstoneId: number;
  capstoneName: string;
  completedStudents: string;
  completedCount: number;
  pendingStudents: string;
  pendingCount: number;
  totalEnrolledStudents: number;
}

export interface CapstoneStudent {
  id: number;
  name: string;
  email: string;
  completed: boolean;
  score: number;
  leaderBoardRank: number | null;
  noOfAttempts: number;
  passed: boolean;
}
