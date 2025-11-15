import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import StatsCard from '@/components/dashboard/StatsCard';
import { dashboardStats, salesData, organizations, batches } from '@/lib/mockData';
import { 
  Building2, 
  Users, 
  UserCheck, 
  UserX, 
  GraduationCap, 
  DollarSign,
  TrendingUp,
  Activity
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

export default function Dashboard() {
  const recentOrganizations = organizations.slice(0, 5);
  const recentBatches = batches.slice(0, 5);

  const organizationTypeData = [
    { name: 'Colleges', value: organizations.filter(org => org.type === 'college').length, color: '#3b82f6' },
    { name: 'Companies', value: organizations.filter(org => org.type === 'company').length, color: '#10b981' }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Organizations"
          value={dashboardStats.totalOrganizations}
          change="+2 this month"
          changeType="positive"
          icon={Building2}
          iconColor="text-blue-600"
        />
        <StatsCard
          title="Total Batches"
          value={dashboardStats.totalBatches}
          change="+1 this month"
          changeType="positive"
          icon={GraduationCap}
          iconColor="text-green-600"
        />
        <StatsCard
          title="Total Users"
          value={dashboardStats.totalSignupUsers}
          change="+15 this week"
          changeType="positive"
          icon={Users}
          iconColor="text-purple-600"
        />
        <StatsCard
          title="Total Sales"
          value={`$${dashboardStats.totalSales.toLocaleString()}`}
          change={`+${dashboardStats.monthlyGrowth}% this month`}
          changeType="positive"
          icon={DollarSign}
          iconColor="text-yellow-600"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Active Users"
          value={dashboardStats.totalActiveUsers}
          change="Last 5 days activity"
          changeType="neutral"
          icon={UserCheck}
          iconColor="text-green-600"
        />
        <StatsCard
          title="Inactive Users"
          value={dashboardStats.totalInactiveUsers}
          change="No activity 5+ days"
          changeType="neutral"
          icon={UserX}
          iconColor="text-red-600"
        />
        <StatsCard
          title="Activity Rate"
          value={`${Math.round((dashboardStats.totalActiveUsers / dashboardStats.totalSignupUsers) * 100)}%`}
          change="User engagement"
          changeType="positive"
          icon={Activity}
          iconColor="text-blue-600"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5" />
              <span>Revenue Trend</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, 'Revenue']} />
                <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Organization Types */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Building2 className="w-5 h-5" />
              <span>Organization Types</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={organizationTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {organizationTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Organizations */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Organizations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrganizations.map((org) => (
                <div key={org.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium">{org.name}</h4>
                    <p className="text-sm text-gray-600">{org.type} • {org.contactPerson}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{org.totalStudents} students</p>
                    <p className="text-xs text-gray-500">
                      {new Date(org.onboardedDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Batches */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Batches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentBatches.map((batch) => (
                <div key={batch.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium">{batch.name}</h4>
                    <p className="text-sm text-gray-600">{batch.organizationName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{batch.totalStudents} students</p>
                    <p className="text-xs text-gray-500">
                      {batch.activeStudents} active
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* New Students Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="w-5 h-5" />
            <span>New Students by Month</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="newStudents" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}