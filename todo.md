# TrainingMug Super Admin Dashboard - Implementation Plan

## Overview
Building a comprehensive super admin dashboard for TrainingMug platform with organization management, batch analytics, course analytics, and detailed student tracking.

## Key Features to Implement
1. Super Admin Role Features
2. Dashboard Analytics Overview
3. Left Sidebar Navigation
4. Batch-wise Analytics
5. Course-wise Analytics
6. Organizations Management
7. Users Overview
8. Sales Reports

## Files to Create/Modify

### 1. Core Layout & Navigation
- `src/components/layout/Sidebar.tsx` - Left sidebar navigation
- `src/components/layout/Header.tsx` - Top header with user info
- `src/components/layout/DashboardLayout.tsx` - Main layout wrapper

### 2. Dashboard Pages
- `src/pages/Dashboard.tsx` - Main dashboard overview
- `src/pages/BatchAnalytics.tsx` - Batch-wise analytics
- `src/pages/CourseAnalytics.tsx` - Course-wise analytics
- `src/pages/Organizations.tsx` - Organizations management
- `src/pages/Users.tsx` - Users overview
- `src/pages/Sales.tsx` - Sales reports

### 3. Components
- `src/components/dashboard/StatsCard.tsx` - Statistics cards
- `src/components/dashboard/StudentTable.tsx` - Student data table
- `src/components/dashboard/ProgressChart.tsx` - Progress visualization
- `src/components/modals/StudentDetailsModal.tsx` - Student details popup

### 4. Data & Types
- `src/lib/mockData.ts` - Mock data for demonstration
- `src/types/dashboard.ts` - TypeScript interfaces

### 5. Utilities
- `src/lib/utils.ts` - Utility functions (already exists, will extend)

## Implementation Approach
- Use localStorage for data persistence
- Implement responsive design with Tailwind CSS
- Create interactive charts using Recharts
- Include search and filter functionality
- Mock data structure for organizations, batches, courses, and students
- Active/inactive user logic based on 5-day criteria

## Student Data Structure
Each student record will include:
- Personal info: name, contact, email
- Enrollment: enrolled date, batch
- Activity: last active date, active status
- Progress: quizzes (x/total), coding exercises (x/total), capstone projects (x/total)
- Completion: course completion percentage