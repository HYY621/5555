import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { format } from 'date-fns';

// 定义类型
interface Registration {
  id: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  registeredAt: string;
}

interface Stats {
  total: number;
  today: number;
}

interface AdminDashboardProps {
  stats: Stats;
  registrations: Registration[];
}

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE'];

export function AdminDashboard({ stats, registrations }: AdminDashboardProps) {
  // 准备图表数据
  const registrationData = registrations.reduce((acc, reg) => {
    const date = format(new Date(reg.registeredAt), 'MM-dd');
    if (acc[date]) {
      acc[date] += 1;
    } else {
      acc[date] = 1;
    }
    return acc;
  }, {} as Record<string, number>);
  
  const chartData = Object.entries(registrationData).map(([date, count]) => ({
    date,
    报名人数: count
  }));
  
  // 按报名时间排序
  const sortedRegistrations = [...registrations].sort(
    (a, b) => new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime()
  );

  return (
    <div className="space-y-8">
      {/* 统计概览 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">报名统计</h3>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-4 bg-amber-50 rounded-lg">
              <p className="text-sm text-gray-500 mb-1">总报名人数</p>
              <p className="text-4xl font-bold text-amber-900">{stats.total}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-500 mb-1">今日报名</p>
              <p className="text-4xl font-bold text-green-700">{stats.today}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">报名趋势</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="报名人数" fill="#8B5A2B" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* 报名列表 */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">报名人员列表</h3>
        
        {registrations.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            暂无报名记录
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">姓名</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">电话</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">邮箱</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">报名时间</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">备注</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sortedRegistrations.map((registration) => (
                  <tr key={registration.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">{registration.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{registration.phone}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{registration.email || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {format(new Date(registration.registeredAt), 'yyyy-MM-dd HH:mm')}
                    </td>
                    <td className="px-6 py-4 max-w-xs truncate">{registration.notes || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}