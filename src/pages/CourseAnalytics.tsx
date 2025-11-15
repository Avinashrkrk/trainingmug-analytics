import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import StudentTable from '@/components/dashboard/StudentTable';
import StudentDetailsModal from '@/components/modals/StudentDetailsModal';
import { courses, students } from '@/lib/mockData';
import { Student } from '@/types/dashboard';
import { BookOpen, Users, UserCheck, ArrowLeft, Code, Trophy } from 'lucide-react';

export default function CourseAnalytics() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const handleCourseClick = (courseId: string) => {
    setSelectedCourse(courseId);
  };

  const handleBackToCourses = () => {
    setSelectedCourse(null);
  };

  // Get current course data
  const currentCourse = selectedCourse ? courses.find(c => c.id === selectedCourse) : null;

  // Get students for current course
  const getCourseStudents = (courseId: string) => {
    return students.filter(s => s.courseId === courseId);
  };

  if (selectedCourse && currentCourse) {
    const courseStudents = getCourseStudents(selectedCourse);
    const activeStudents = courseStudents.filter(s => s.isActive);
    const inactiveStudents = courseStudents.filter(s => !s.isActive);
    const avgCompletion = courseStudents.length > 0 
      ? Math.round(courseStudents.reduce((acc, s) => acc + s.completionPercentage, 0) / courseStudents.length) 
      : 0;

    return (
      <div className="p-6 space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Button variant="ghost" size="sm" onClick={handleBackToCourses}>
            Course Analytics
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
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">{currentCourse.name}</h1>
            <Badge variant="outline" className="text-lg px-3 py-1">
              {currentCourse.careerPath.toUpperCase()}
            </Badge>
          </div>
          
          {/* Course Stats */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{courseStudents.length}</div>
              <div className="text-sm text-gray-600">Total Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{activeStudents.length}</div>
              <div className="text-sm text-gray-600">Active Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{inactiveStudents.length}</div>
              <div className="text-sm text-gray-600">Inactive Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{avgCompletion}%</div>
              <div className="text-sm text-gray-600">Avg Completion</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {Math.round((activeStudents.length / courseStudents.length) * 100) || 0}%
              </div>
              <div className="text-sm text-gray-600">Activity Rate</div>
            </div>
          </div>

          {/* Course Content Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <div>
                <div className="font-medium">{currentCourse.totalQuizzes}</div>
                <div className="text-sm text-gray-600">Total Quizzes</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <Code className="w-8 h-8 text-green-600" />
              <div>
                <div className="font-medium">{currentCourse.totalCodingExercises}</div>
                <div className="text-sm text-gray-600">Coding Exercises</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
              <Trophy className="w-8 h-8 text-purple-600" />
              <div>
                <div className="font-medium">{currentCourse.totalCapstoneProjects}</div>
                <div className="text-sm text-gray-600">Capstone Projects</div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quiz Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {courseStudents.length > 0 ? (
                  <>
                    <div className="flex justify-between">
                      <span className="text-sm">Average Completed:</span>
                      <span className="font-medium">
                        {Math.round(courseStudents.reduce((acc, s) => acc + s.quizzesCompleted, 0) / courseStudents.length)} / {currentCourse.totalQuizzes}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Completion Rate:</span>
                      <span className="font-medium">
                        {Math.round((courseStudents.reduce((acc, s) => acc + s.quizzesCompleted, 0) / (courseStudents.length * currentCourse.totalQuizzes)) * 100)}%
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="text-sm text-gray-500">No data available</div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Coding Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {courseStudents.length > 0 ? (
                  <>
                    <div className="flex justify-between">
                      <span className="text-sm">Average Completed:</span>
                      <span className="font-medium">
                        {Math.round(courseStudents.reduce((acc, s) => acc + s.codingExercisesCompleted, 0) / courseStudents.length)} / {currentCourse.totalCodingExercises}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Completion Rate:</span>
                      <span className="font-medium">
                        {Math.round((courseStudents.reduce((acc, s) => acc + s.codingExercisesCompleted, 0) / (courseStudents.length * currentCourse.totalCodingExercises)) * 100)}%
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="text-sm text-gray-500">No data available</div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Project Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {courseStudents.length > 0 ? (
                  <>
                    <div className="flex justify-between">
                      <span className="text-sm">Average Completed:</span>
                      <span className="font-medium">
                        {Math.round(courseStudents.reduce((acc, s) => acc + s.capstoneProjectsCompleted, 0) / courseStudents.length)} / {currentCourse.totalCapstoneProjects}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Completion Rate:</span>
                      <span className="font-medium">
                        {Math.round((courseStudents.reduce((acc, s) => acc + s.capstoneProjectsCompleted, 0) / (courseStudents.length * currentCourse.totalCapstoneProjects)) * 100)}%
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="text-sm text-gray-500">No data available</div>
                )}
              </div>
            </CardContent>
          </Card>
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

  // Default view - show all courses
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Course Analytics</h1>
        <div className="flex items-center space-x-2">
          <BookOpen className="w-6 h-6 text-blue-600" />
          <span className="text-lg font-medium">{courses.length} Total Courses</span>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {courses.map((course) => {
          const courseStudents = getCourseStudents(course.id);
          const activeStudents = courseStudents.filter(s => s.isActive);
          const avgCompletion = courseStudents.length > 0 
            ? Math.round(courseStudents.reduce((acc, s) => acc + s.completionPercentage, 0) / courseStudents.length) 
            : 0;

          return (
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
                <div className="space-y-4">
                  {/* Student Stats */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-blue-600">{courseStudents.length}</div>
                      <div className="text-xs text-gray-600">Total</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-green-600">{activeStudents.length}</div>
                      <div className="text-xs text-gray-600">Active</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-purple-600">{avgCompletion}%</div>
                      <div className="text-xs text-gray-600">Avg Complete</div>
                    </div>
                  </div>

                  {/* Course Content */}
                  <div className="pt-3 border-t space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Quizzes:</span>
                      <span className="font-medium">{course.totalQuizzes}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Coding Exercises:</span>
                      <span className="font-medium">{course.totalCodingExercises}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Capstone Projects:</span>
                      <span className="font-medium">{course.totalCapstoneProjects}</span>
                    </div>
                  </div>

                  {/* Activity Rate */}
                  <div className="pt-3 border-t">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Activity Rate:</span>
                      <Badge variant={activeStudents.length / courseStudents.length > 0.8 ? "default" : "secondary"}>
                        {Math.round((activeStudents.length / courseStudents.length) * 100) || 0}%
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}