import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { salesData, organizations, students, dashboardStats } from '@/lib/mockData';
import { DollarSign, TrendingUp, Building2, Users, Calendar, Target } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, ComposedChart, Area, AreaChart } from 'recharts';

export default function Sales() {
  const totalRevenue = salesData.reduce((acc, data) => acc + data.revenue, 0);
  const avgMonthlyRevenue = Math.round(totalRevenue / salesData.length);
  const totalNewOrgs = salesData.reduce((acc, data) => acc + data.newOrganizations, 0);
  const totalNewStudents = salesData.reduce((acc, data) => acc + data.newStudents, 0);

  // Calculate growth metrics
  const currentMonth = salesData[salesData.length - 1];
  const previousMonth = salesData[salesData.length - 2];
  const revenueGrowth = previousMonth ? 
    Math.round(((currentMonth.revenue - previousMonth.revenue) / previousMonth.revenue) * 100) : 0;

  // Revenue by organization type
  const collegeOrgs = organizations.filter(org => org.type === 'college');
  const companyOrgs = organizations.filter(org => org.type === 'company');
  const collegeRevenue = Math.round(totalRevenue * 0.6); // Assuming 60% from colleges
  const companyRevenue = totalRevenue - collegeRevenue;

  const revenueByType = [
    { type: 'Colleges', revenue: collegeRevenue, organizations: collegeOrgs.length },
    { type: 'Companies', revenue: companyRevenue, organizations: companyOrgs.length }
  ];

  // Monthly targets vs actual
  const monthlyTargets = salesData.map(data => ({
    ...data,
    target: 30000, // Example target
    achievement: Math.round((data.revenue / 30000) * 100)
  }));

  // Student acquisition cost
  const avgAcquisitionCost = totalNewStudents > 0 ? Math.round(totalRevenue / totalNewStudents) : 0;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Sales Reports</h1>
        <div className="flex items-center space-x-2">
          <DollarSign className="w-6 h-6 text-green-600" />
          <span className="text-lg font-medium">${totalRevenue.toLocaleString()} Total Revenue</span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-8 h-8 text-green-600" />
              <div>
                <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Total Revenue</div>
                <div className="text-xs text-green-600 mt-1">+{revenueGrowth}% from last month</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-8 h-8 text-blue-600" />
              <div>
                <div className="text-2xl font-bold">${avgMonthlyRevenue.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Avg Monthly Revenue</div>
                <div className="text-xs text-blue-600 mt-1">6 months average</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Building2 className="w-8 h-8 text-purple-600" />
              <div>
                <div className="text-2xl font-bold">{totalNewOrgs}</div>
                <div className="text-sm text-gray-600">New Organizations</div>
                <div className="text-xs text-purple-600 mt-1">This year</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Users className="w-8 h-8 text-orange-600" />
              <div>
                <div className="text-2xl font-bold">{totalNewStudents}</div>
                <div className="text-sm text-gray-600">New Students</div>
                <div className="text-xs text-orange-600 mt-1">This year</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Target className="w-8 h-8 text-red-600" />
              <div>
                <div className="text-2xl font-bold">${avgAcquisitionCost}</div>
                <div className="text-sm text-gray-600">Avg Acquisition Cost</div>
                <div className="text-xs text-gray-500 mt-1">Per student</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-8 h-8 text-indigo-600" />
              <div>
                <div className="text-2xl font-bold">{Math.round(totalRevenue / 12)}</div>
                <div className="text-sm text-gray-600">Monthly Run Rate</div>
                <div className="text-xs text-indigo-600 mt-1">Projected annual</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-8 h-8 text-teal-600" />
              <div>
                <div className="text-2xl font-bold">{Math.round((currentMonth.achievement || 0))}%</div>
                <div className="text-sm text-gray-600">Target Achievement</div>
                <div className="text-xs text-teal-600 mt-1">Current month</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5" />
              <span>Revenue Trend</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, 'Revenue']} />
                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue by Organization Type */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Building2 className="w-5 h-5" />
              <span>Revenue by Organization Type</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueByType}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, 'Revenue']} />
                <Bar dataKey="revenue" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* New Organizations & Students */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>New Acquisitions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="newOrganizations" fill="#8b5cf6" name="New Organizations" />
                <Line type="monotone" dataKey="newStudents" stroke="#f59e0b" strokeWidth={2} name="New Students" />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly Targets vs Achievement */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5" />
              <span>Target vs Achievement</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyTargets}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value, name) => 
                  name === 'target' || name === 'revenue' ? [`$${value}`, name] : [`${value}%`, 'Achievement']
                } />
                <Bar dataKey="target" fill="#e5e7eb" name="Target" />
                <Bar dataKey="revenue" fill="#3b82f6" name="Actual Revenue" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Sales Summary Table */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Sales Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Month</th>
                  <th className="text-right py-2">Revenue</th>
                  <th className="text-right py-2">New Organizations</th>
                  <th className="text-right py-2">New Students</th>
                  <th className="text-right py-2">Target Achievement</th>
                  <th className="text-right py-2">Growth</th>
                </tr>
              </thead>
              <tbody>
                {salesData.map((data, index) => {
                  const prevData = index > 0 ? salesData[index - 1] : null;
                  const growth = prevData ? 
                    Math.round(((data.revenue - prevData.revenue) / prevData.revenue) * 100) : 0;
                  const achievement = Math.round((data.revenue / 30000) * 100);
                  
                  return (
                    <tr key={data.month} className="border-b">
                      <td className="py-3 font-medium">{data.month}</td>
                      <td className="text-right py-3">${data.revenue.toLocaleString()}</td>
                      <td className="text-right py-3">{data.newOrganizations}</td>
                      <td className="text-right py-3">{data.newStudents}</td>
                      <td className="text-right py-3">
                        <Badge variant={achievement >= 100 ? "default" : "secondary"}>
                          {achievement}%
                        </Badge>
                      </td>
                      <td className="text-right py-3">
                        <span className={growth >= 0 ? "text-green-600" : "text-red-600"}>
                          {growth >= 0 ? '+' : ''}{growth}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}