import { Student } from '@/types/dashboard';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Mail, Phone, Calendar, Activity, BookOpen, Code, Trophy } from 'lucide-react';

interface StudentDetailsModalProps {
  student: Student | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function StudentDetailsModal({ student, isOpen, onClose }: StudentDetailsModalProps) {
  if (!student) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const progressItems = [
    {
      label: 'Quizzes',
      completed: student.quizzesCompleted,
      total: student.totalQuizzes,
      icon: BookOpen,
      color: 'text-blue-600'
    },
    {
      label: 'Coding Exercises',
      completed: student.codingExercisesCompleted,
      total: student.totalCodingExercises,
      icon: Code,
      color: 'text-green-600'
    },
    {
      label: 'Capstone Projects',
      completed: student.capstoneProjectsCompleted,
      total: student.totalCapstoneProjects,
      icon: Trophy,
      color: 'text-purple-600'
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <User className="w-5 h-5" />
            <span>Student Details</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Name</p>
                    <p className="font-medium">{student.name}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-medium">{student.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Contact Number</p>
                    <p className="font-medium">{student.contactNumber}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Activity className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <Badge variant={student.isActive ? "default" : "secondary"}>
                      {student.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Course Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Course Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Course</p>
                  <p className="font-medium">{student.courseName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Batch</p>
                  <p className="font-medium">{student.batchName}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Enrolled Date</p>
                    <p className="font-medium">{formatDate(student.enrolledDate)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Activity className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Last Active</p>
                    <p className="font-medium">{formatDate(student.lastActiveDate)}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Progress Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Progress Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Overall Completion */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Overall Completion</span>
                  <span className="text-sm font-bold">{student.completionPercentage}%</span>
                </div>
                <Progress value={student.completionPercentage} className="h-3" />
              </div>

              {/* Individual Progress Items */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {progressItems.map((item) => {
                  const Icon = item.icon;
                  const percentage = item.total > 0 ? Math.round((item.completed / item.total) * 100) : 0;
                  
                  return (
                    <div key={item.label} className="text-center p-4 bg-gray-50 rounded-lg">
                      <Icon className={`w-8 h-8 mx-auto mb-2 ${item.color}`} />
                      <h4 className="font-medium text-sm mb-2">{item.label}</h4>
                      <div className="text-2xl font-bold mb-1">
                        {item.completed}/{item.total}
                      </div>
                      <Progress value={percentage} className="h-2 mb-1" />
                      <div className="text-xs text-gray-600">{percentage}% Complete</div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}