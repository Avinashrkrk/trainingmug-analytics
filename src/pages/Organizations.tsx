import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { organizations, batches } from '@/lib/mockData';
import { Building2, Search, Users, GraduationCap, Mail, Phone, Calendar } from 'lucide-react';

export default function Organizations() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrganizations = organizations.filter(org =>
    org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    org.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
    org.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getOrganizationBatches = (orgId: string) => {
    return batches.filter(batch => batch.organizationId === orgId);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Organizations</h1>
        <div className="flex items-center space-x-2">
          <Building2 className="w-6 h-6 text-blue-600" />
          <span className="text-lg font-medium">{organizations.length} Total Organizations</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Building2 className="w-8 h-8 text-blue-600" />
              <div>
                <div className="text-2xl font-bold">{organizations.length}</div>
                <div className="text-sm text-gray-600">Total Organizations</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <GraduationCap className="w-8 h-8 text-green-600" />
              <div>
                <div className="text-2xl font-bold">{organizations.filter(org => org.type === 'college').length}</div>
                <div className="text-sm text-gray-600">Colleges</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Building2 className="w-8 h-8 text-purple-600" />
              <div>
                <div className="text-2xl font-bold">{organizations.filter(org => org.type === 'company').length}</div>
                <div className="text-sm text-gray-600">Companies</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Users className="w-8 h-8 text-orange-600" />
              <div>
                <div className="text-2xl font-bold">{organizations.reduce((acc, org) => acc + org.totalStudents, 0)}</div>
                <div className="text-sm text-gray-600">Total Students</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Organizations Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Organizations Overview</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search organizations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
                  <TableHead>Organization</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Contact Person</TableHead>
                  <TableHead>Contact Info</TableHead>
                  <TableHead>Onboarded</TableHead>
                  <TableHead>Batches</TableHead>
                  <TableHead>Students</TableHead>
                  <TableHead>Active Students</TableHead>
                  <TableHead>Activity Rate</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrganizations.map((org) => {
                  const orgBatches = getOrganizationBatches(org.id);
                  const activityRate = org.totalStudents > 0 ? Math.round((org.activeStudents / org.totalStudents) * 100) : 0;
                  
                  return (
                    <TableRow key={org.id}>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Building2 className="w-4 h-4 text-gray-500" />
                          <div>
                            <div className="font-medium">{org.name}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={org.type === 'college' ? 'default' : 'secondary'}>
                          {org.type}
                        </Badge>
                      </TableCell>
                      <TableCell>{org.contactPerson}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-1 text-sm">
                            <Mail className="w-3 h-3" />
                            <span>{org.email}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm">
                            <Phone className="w-3 h-3" />
                            <span>{org.phone}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span>{formatDate(org.onboardedDate)}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-center">
                          <div className="font-medium">{org.totalBatches}</div>
                          <div className="text-xs text-gray-500">{orgBatches.length} active</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-center">
                          <div className="font-medium">{org.totalStudents}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-center">
                          <div className="font-medium text-green-600">{org.activeStudents}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${activityRate}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{activityRate}%</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          {filteredOrganizations.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No organizations found matching your search criteria.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Organizations */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Organizations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {organizations
              .sort((a, b) => new Date(b.onboardedDate).getTime() - new Date(a.onboardedDate).getTime())
              .slice(0, 6)
              .map((org) => (
                <div key={org.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium">{org.name}</h3>
                    <Badge variant={org.type === 'college' ? 'default' : 'secondary'} className="text-xs">
                      {org.type}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{org.contactPerson}</p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-500">Students:</span>
                      <span className="font-medium ml-1">{org.totalStudents}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Batches:</span>
                      <span className="font-medium ml-1">{org.totalBatches}</span>
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    Onboarded: {formatDate(org.onboardedDate)}
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}