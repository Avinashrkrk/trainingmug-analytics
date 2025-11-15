import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import StudentTable from '@/components/dashboard/StudentTable';
import StudentDetailsModal from '@/components/modals/StudentDetailsModal';
import { batches, courses, students } from '@/lib/mockData';
import { Student } from '@/types/dashboard';
import { GraduationCap, Users, UserCheck, BookOpen, ArrowLeft } from 'lucide-react';

export default function BatchAnalytics() {
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const handleBatchClick = (batchId: string) => {
    setSelectedBatch(batchId);
    setSelectedCourse(null);
  };

  const handleCourseClick = (courseId: string) => {
    setSelectedCourse(courseId);
  };

  const handleBackToBatches = () => {
    setSelectedBatch(null);
    setSelectedCourse(null);
  };

  const handleBackToCourses = () => {
    setSelectedCourse(null);
  };

  // Get current batch and course data
  const currentBatch = selectedBatch ? batches.find(b => b.id === selectedBatch) : null;
  const currentCourse = selectedCourse ? courses.find(c => c.id === selectedCourse) : null;

  // Get students for current selection
  const getStudentsForView = () => {
    if (selectedCourse && selectedBatch) {
      return students.filter(s => s.courseId === selectedCourse && s.batchId === selectedBatch);
    }
    return [];
  };

  // Get courses for selected batch
  const getCoursesForBatch = (batchId: string) => {
    const batch = batches.find(b => b.id === batchId);
    if (!batch) return [];
    
    return batch.courses.map(courseId => {
      const course = courses.find(c => c.id === courseId);
      const batchStudents = students.filter(s => s.courseId === courseId && s.batchId === batchId);
      const activeStudents = batchStudents.filter(s => s.isActive);
      
      return {
        ...course,
        enrolledStudents: batchStudents.length,
        activeStudents: activeStudents.length,
      };
    }).filter(Boolean);
  };

  if (selectedCourse && currentCourse && currentBatch) {
    const courseStudents = getStudentsForView();
    
    return (
      <div className="p-6 space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Button variant="ghost" size="sm" onClick={handleBackToBatches}>
            Batch Analytics
          </Button>
          <span>/</span>
          <Button variant="ghost" size="sm" onClick={handleBackToCourses}>
            {currentBatch.name}
          </Button>
          <span>/</span>
          <span className="font-medium text-gray-900">{currentCourse.name}</span>
        </div>

        {/* Back Button */}
        <Button variant="outline" onClick={handleBackToCourses} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Courses
        </Button>

        {/* Course Header */}
        <div className="bg-white p-6 rounded-lg border">
          <h1 className="text-2xl font-bold mb-2">{currentCourse.name}</h1>
          <p className="text-gray-600 mb-4">Batch: {currentBatch.name}</p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{courseStudents.length}</div>
              <div className="text-sm text-gray-600">Total Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{courseStudents.filter(s => s.isActive).length}</div>
              <div className="text-sm text-gray-600">Active Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{courseStudents.filter(s => !s.isActive).length}</div>
              <div className="text-sm text-gray-600">Inactive Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {courseStudents.length > 0 ? Math.round(courseStudents.reduce((acc, s) => acc + s.completionPercentage, 0) / courseStudents.length) : 0}%
              </div>
              <div className="text-sm text-gray-600">Avg Completion</div>
            </div>
          </div>
        </div>

        {/* Students Table */}
        <StudentTable
          students={courseStudents}
          title="Course Students"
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

  if (selectedBatch && currentBatch) {
    const batchCourses = getCoursesForBatch(selectedBatch);
    
    return (
      <div className="p-6 space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Button variant="ghost" size="sm" onClick={handleBackToBatches}>
            Batch Analytics
          </Button>
          <span>/</span>
          <span className="font-medium text-gray-900">{currentBatch.name}</span>
        </div>

        {/* Back Button */}
        <Button variant="outline" onClick={handleBackToBatches} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Batches
        </Button>

        {/* Batch Header */}
        <div className="bg-white p-6 rounded-lg border">
          <h1 className="text-2xl font-bold mb-2">{currentBatch.name}</h1>
          <p className="text-gray-600 mb-4">Organization: {currentBatch.organizationName}</p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{currentBatch.totalStudents}</div>
              <div className="text-sm text-gray-600">Total Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{currentBatch.activeStudents}</div>
              <div className="text-sm text-gray-600">Active Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{currentBatch.totalStudents - currentBatch.activeStudents}</div>
              <div className="text-sm text-gray-600">Inactive Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{batchCourses.length}</div>
              <div className="text-sm text-gray-600">Total Courses</div>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {batchCourses.map((course) => (
            <Card key={course.id} className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleCourseClick(course.id)}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center space-x-2">
                    <BookOpen className="w-5 h-5" />
                    <span>{course.name}</span>
                  </span>
                  <Badge variant="outline">{course.careerPath}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Enrolled Students</span>
                    <span className="font-medium">{course.enrolledStudents}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 flex items-center">
                      <UserCheck className="w-4 h-4 mr-1" />
                      Active
                    </span>
                    <span className="font-medium text-green-600">{course.activeStudents}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Inactive</span>
                    <span className="font-medium text-red-600">{course.enrolledStudents - course.activeStudents}</span>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="text-xs text-gray-500 space-y-1">
                      <div>Quizzes: {course.totalQuizzes}</div>
                      <div>Coding Exercises: {course.totalCodingExercises}</div>
                      <div>Capstone Projects: {course.totalCapstoneProjects}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Default view - show all batches
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Batch Analytics</h1>
        <div className="flex items-center space-x-2">
          <GraduationCap className="w-6 h-6 text-blue-600" />
          <span className="text-lg font-medium">{batches.length} Total Batches</span>
        </div>
      </div>

      {/* Batches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {batches.map((batch) => (
          <Card key={batch.id} className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleBatchClick(batch.id)}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5" />
                <span>{batch.name}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Organization</span>
                  <span className="font-medium">{batch.organizationName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    Total Students
                  </span>
                  <span className="font-medium">{batch.totalStudents}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 flex items-center">
                    <UserCheck className="w-4 h-4 mr-1" />
                    Active Students
                  </span>
                  <span className="font-medium text-green-600">{batch.activeStudents}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Inactive Students</span>
                  <span className="font-medium text-red-600">{batch.totalStudents - batch.activeStudents}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Courses</span>
                  <span className="font-medium">{batch.courses.length}</span>
                </div>
                <div className="pt-2 border-t">
                  <div className="text-xs text-gray-500">
                    {new Date(batch.startDate).toLocaleDateString()} - {new Date(batch.endDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}