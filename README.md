# TrainingMug Analytics Dashboard

A production-ready analytics dashboard for TrainingMug platform with React, TypeScript, and modern tooling.

## Features

- 🎨 **Dark Theme UI** - Modern dark theme matching TrainingMug brand
- 🚀 **React Router** - Full routing support with proper navigation
- 🔄 **React Query** - Efficient data fetching and caching
- 📡 **API Integration Ready** - Structured API service layer
- ⚡ **TypeScript** - Full type safety
- 🎯 **Production Ready** - Error handling, loading states, and best practices

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Common components (Loading, Error, etc.)
│   ├── dashboard/      # Dashboard-specific components
│   ├── layout/         # Layout components (Sidebar, Header, etc.)
│   └── ui/             # shadcn/ui components
├── config/             # Configuration files
│   ├── api.ts          # API endpoints configuration
│   └── routes.ts       # Route definitions
├── hooks/              # Custom React hooks
│   └── api/            # API data fetching hooks
├── pages/              # Page components
├── services/            # API service layer
│   └── api/            # API client and services
├── types/               # TypeScript type definitions
└── utils/               # Utility functions
```

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- Backend API (optional - uses mock data by default)

### Installation

```bash
# Install dependencies
npm install
# or
bun install
```

### Development Mode (Mock Data)

The application works out of the box with **mock data** for UI development:

```bash
npm run dev
# or
bun run dev
```

The application will be available at `http://localhost:5173` and will use mock data automatically.

### Connecting to Real API

When your Swagger API is ready, create a `.env` file:

```env
# Your deployed Swagger API URL
VITE_API_BASE_URL=https://your-api-domain.com/api

# Disable mock data to use real API
VITE_USE_MOCK_DATA=false
```

See [API_SETUP.md](./API_SETUP.md) for detailed API integration guide.

## API Integration

### API Configuration

The API base URL is configured in `src/config/api.ts`. Update the `API_CONFIG.baseURL` or set the `VITE_API_BASE_URL` environment variable.

### API Services

All API services are located in `src/services/api/`:

- `client.ts` - Base HTTP client with error handling
- `dashboard.ts` - Dashboard statistics
- `organizations.ts` - Organization management
- `batches.ts` - Batch management
- `courses.ts` - Course management
- `students.ts` - Student management
- `users.ts` - User analytics
- `sales.ts` - Sales data

### Using API Hooks

The project uses React Query hooks for data fetching. Example:

```typescript
import { useDashboardStats } from '@/hooks/api/useDashboard';

function Dashboard() {
  const { data, isLoading, error } = useDashboardStats();

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage />;

  return <div>{/* Your component */}</div>;
}
```

### Available Hooks

- `useDashboardStats()` - Dashboard statistics
- `useSalesData()` - Sales data
- `useOrganizations()` - All organizations
- `useOrganization(id)` - Single organization
- `useBatches()` - All batches
- `useBatch(id)` - Single batch
- `useCourses()` - All courses
- `useCourse(id)` - Single course
- `useStudents()` - All students
- `useStudent(id)` - Single student
- `useUsers()` - All users
- `useUserAnalytics()` - User analytics
- `useSalesOverview()` - Sales overview

## Routing

Routes are defined in `src/config/routes.ts` and configured in `src/routes/index.tsx`.

### Available Routes

- `/` - Dashboard
- `/organizations` - Organizations Management
- `/batch-analytics` - Batch Analytics
- `/course-analytics` - Course Analytics
- `/users` - Users Overview
- `/sales` - Sales Reports

## Backend API Requirements

The frontend expects the following API endpoints:

### Dashboard

- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/dashboard/sales` - Sales data

### Organizations

- `GET /api/organizations` - List all organizations
- `GET /api/organizations/:id` - Get organization by ID
- `POST /api/organizations` - Create organization
- `PUT /api/organizations/:id` - Update organization
- `DELETE /api/organizations/:id` - Delete organization

### Batches

- `GET /api/batches` - List all batches
- `GET /api/batches/:id` - Get batch by ID
- `GET /api/batches?organizationId=:id` - Get batches by organization
- `POST /api/batches` - Create batch
- `PUT /api/batches/:id` - Update batch
- `DELETE /api/batches/:id` - Delete batch

### Courses

- `GET /api/courses` - List all courses
- `GET /api/courses/:id` - Get course by ID
- `GET /api/courses?batchId=:id` - Get courses by batch
- `GET /api/courses/:id/analytics` - Get course analytics
- `POST /api/courses` - Create course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

### Students

- `GET /api/students` - List all students
- `GET /api/students/:id` - Get student by ID
- `GET /api/students?batchId=:id` - Get students by batch
- `GET /api/students?courseId=:id` - Get students by course
- `GET /api/students?batchId=:id&courseId=:id` - Get students by batch and course
- `POST /api/students` - Create student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Users

- `GET /api/users` - List all users
- `GET /api/users/:id` - Get user by ID
- `GET /api/users/active` - Get active users
- `GET /api/users/inactive` - Get inactive users
- `GET /api/users/analytics` - Get user analytics

### Sales

- `GET /api/sales/overview` - Sales overview
- `GET /api/sales/revenue` - Revenue data
- `GET /api/sales/trends` - Revenue trends

## Error Handling

The API client automatically handles errors and shows toast notifications. For 401 errors (unauthorized), no toast is shown to allow custom handling.

## Authentication

To add authentication, update the `getAuthToken()` method in `src/services/api/client.ts`:

```typescript
private getAuthToken(): string | null {
  return localStorage.getItem('authToken');
}
```

## Building for Production

```bash
npm run build
# or
bun run build
```

The production build will be in the `dist/` directory.

## License

Copyright © TrainingMug
