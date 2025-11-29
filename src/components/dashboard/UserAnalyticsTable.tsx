import { Eye, Search } from 'lucide-react';
import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { CourseLearner } from '@/types/analytics';

interface UserAnalyticsTableProps {
  users: CourseLearner[];
  title: string;
  onUserClick?: (user: CourseLearner) => void;
}

const formatDate = (date?: string) => {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export default function UserAnalyticsTable({ users, title, onUserClick }: UserAnalyticsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter((user) => {
    const term = searchTerm.toLowerCase();
    return (
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.courseName.toLowerCase().includes(term)
    );
  });

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <CardTitle>{title}</CardTitle>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Completion</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead>Enrolled</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={`${user.id}-${user.courseName}`}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.phone || '—'}</TableCell>
                  <TableCell>{user.courseName}</TableCell>
                  <TableCell>
                    <Badge
                      variant={user.status === 'ACTIVE' ? 'default' : 'secondary'}
                      className="uppercase"
                    >
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="min-w-32 space-y-1 text-xs text-muted-foreground">
                      <div>
                        Quiz: {user.progress.passedQuizzes}/{user.progress.totalQuizzes || 0}
                      </div>
                      <div>
                        Coding: {user.progress.passedCoding}/{user.progress.totalCoding || 0}
                      </div>
                      <div>
                        Capstone: {user.progress.passedCapstone}/{user.progress.totalCapstone || 0}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Progress value={user.courseCompletion} className="w-16" />
                      <span className="text-sm font-medium">{user.courseCompletion}%</span>
                    </div>
                  </TableCell>
                  <TableCell>{formatDate(user.lastLoggedInDate)}</TableCell>
                  <TableCell>{formatDate(user.enrolled_Date)}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" onClick={() => onUserClick?.(user)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="py-8 text-center text-muted-foreground">No users found.</div>
        )}
      </CardContent>
    </Card>
  );
}
