import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import StudentTable from '@/components/dashboard/StudentTable';
import StudentDetailsModal from '@/components/modals/StudentDetailsModal';
import { students, dashboardStats } from '@/lib/mockData';
import { Student } from '@/types/dashboard';
import { Users as UsersIcon, UserCheck, UserX, Activity, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function Users() {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'active' | 'inactive'>('all');

  const activeStudents = students.filter(s => s.isActive);
  const inactiveStudents = students.filter(s => !s.isActive);

  const getFilteredStudents = () => {
    switch (filterType) {
      case 'active':
        return activeStudents;
      case 'inactive':
        return inactiveStudents;
      default:
        return students;
    }
  };

  // Activity data for chart
  const activityData = [
    { name: 'Active Users', value: activeStudents.length, color: '#10b981' },
    { name: 'Inactive Users', value: inactiveStudents.length, color: '#ef4444' }
  ];

  // Completion rate distribution
  const completionRanges = [
    { range: '0-20%', count: students.filter(s => s.completionPercentage <= 20).length },
    { range: '21-40%', count: students.filter(s => s.completionPercentage > 20 && s.completionPercentage <= 40).length },
    { range: '41-60%', count: students.filter(s => s.completionPercentage > 40 && s.completionPercentage <= 60).length },
    { range: '61-80%', count: students.filter(s => s.completionPercentage > 60 && s.completionPercentage <= 80).length },
    { range: '81-100%', count: students.filter(s => s.completionPercentage > 80).length }
  ];

  // Course enrollment distribution
  const courseEnrollment = students.reduce((acc, student) => {
    const existing = acc.find(item => item.course === student.courseName);
    if (existing) {
      existing.students += 1;
      if (student.isActive) existing.active += 1;
    } else {
      acc.push({
        course: student.courseName,
        students: 1,
        active: student.isActive ? 1 : 0
      });
    }
    return acc;
  }, [] as { course: string; students: number; active: number }[]);

  const avgCompletionRate = students.length > 0 
    ? Math.round(students.reduce((acc, s) => acc + s.completionPercentage, 0) / students.length)
    : 0;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Users Overview</h1>
        <div className="flex items-center space-x-2">
          <UsersIcon className="w-6 h-6 text-blue-600" />
          <span className="text-lg font-medium">{students.length} Total Users</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <UsersIcon className="w-8 h-8 text-blue-600" />
              <div>
                <div className="text-2xl font-bold">{dashboardStats.totalSignupUsers}</div>
                <div className="text-sm text-gray-600">Total Users</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <UserCheck className="w-8 h-8 text-green-600" />
              <div>
                <div className="text-2xl font-bold">{dashboardStats.totalActiveUsers}</div>
                <div className="text-sm text-gray-600">Active Users</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <UserX className="w-8 h-8 text-red-600" />
              <div>
                <div className="text-2xl font-bold">{dashboardStats.totalInactiveUsers}</div>
                <div className="text-sm text-gray-600">Inactive Users</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Activity className="w-8 h-8 text-purple-600" />
              <div>
                <div className="text-2xl font-bold">{Math.round((dashboardStats.totalActiveUsers / dashboardStats.totalSignupUsers) * 100)}%</div>
                <div className="text-sm text-gray-600">Activity Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-8 h-8 text-orange-600" />
              <div>
                <div className="text-2xl font-bold">{avgCompletionRate}%</div>
                <div className="text-sm text-gray-600">Avg Completion</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Buttons */}
      <div className="flex space-x-2">
        <Badge 
          variant={filterType === 'all' ? 'default' : 'outline'}
          className="cursor-pointer px-4 py-2"
          onClick={() => setFilterType('all')}
        >
          All Users ({students.length})
        </Badge>
        <Badge 
          variant={filterType === 'active' ? 'default' : 'outline'}
          className="cursor-pointer px-4 py-2"
          onClick={() => setFilterType('active')}
        >
          Active Users ({activeStudents.length})
        </Badge>
        <Badge 
          variant={filterType === 'inactive' ? 'default' : 'outline'}
          className="cursor-pointer px-4 py-2"
          onClick={() => setFilterType('inactive')}
        >
          Inactive Users ({inactiveStudents.length})
        </Badge>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User Activity Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>User Activity Status</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={activityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={60}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {activityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Completion Rate Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Completion Rate Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={completionRanges}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Course Enrollment */}
        <Card>
          <CardHeader>
            <CardTitle>Course Enrollment</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={courseEnrollment}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="course" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" fill="#10b981" />
                <Bar dataKey="active" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Users Table */}
      <StudentTable
        students={getFilteredStudents()}
        title={`${filterType === 'all' ? 'All' : filterType === 'active' ? 'Active' : 'Inactive'} Users`}
        onStudentClick={setSelectedStudent}
      />

      {/* Student Details Modal */}
      <StudentDetailsModal
        student={selectedStudent}
        isOpen={!!selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />
    </div>
  );
}