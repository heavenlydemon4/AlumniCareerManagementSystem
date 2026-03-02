import { useGraduates } from '../context/GraduateContext';
import { Card } from '../components/ui/card';
import { Users, Briefcase, GraduationCap, TrendingUp } from 'lucide-react';
import { Link } from 'react-router';

export default function Dashboard() {
  const { graduates } = useGraduates();

  const stats = {
    total: graduates.length,
    employed: graduates.filter(g => g.employment_status === 'employed').length,
    seeking: graduates.filter(g => g.employment_status === 'seeking').length,
    furtherEducation: graduates.filter(g => g.employment_status === 'further_education').length,
  };

  const employmentRate = ((stats.employed / stats.total) * 100).toFixed(1);

  const recentGraduates = graduates
    .sort((a, b) => new Date(b.date_added).getTime() - new Date(a.date_added).getTime())
    .slice(0, 5);

  const statCards = [
    {
      title: 'Total Graduates',
      value: stats.total,
      icon: Users,
      color: 'bg-blue-500',
      link: '/graduates',
    },
    {
      title: 'Employed',
      value: stats.employed,
      icon: Briefcase,
      color: 'bg-green-500',
    },
    {
      title: 'Job Seeking',
      value: stats.seeking,
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
    {
      title: 'Further Education',
      value: stats.furtherEducation,
      icon: GraduationCap,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h2 className="text-3xl font-semibold text-slate-900">Dashboard</h2>
        <p className="text-slate-600 mt-1">Overview of fresh graduate tracking system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-600">{stat.title}</p>
                  <p className="text-3xl font-semibold text-slate-900 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              {stat.link && (
                <Link to={stat.link} className="text-sm text-blue-600 hover:text-blue-700 mt-4 inline-block">
                  View all →
                </Link>
              )}
            </Card>
          );
        })}
      </div>

      {/* Employment Rate */}
      <Card className="p-6">
        <h3 className="font-semibold text-slate-900 mb-4">Employment Rate</h3>
        <div className="flex items-center gap-4">
          <div className="text-4xl font-semibold text-green-600">{employmentRate}%</div>
          <div className="flex-1">
            <div className="w-full bg-slate-200 rounded-full h-4">
              <div
                className="bg-green-500 h-4 rounded-full transition-all"
                style={{ width: `${employmentRate}%` }}
              />
            </div>
          </div>
        </div>
        <p className="text-sm text-slate-600 mt-2">
          {stats.employed} out of {stats.total} graduates are currently employed
        </p>
      </Card>

      {/* Recent Graduates */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-900">Recently Added</h3>
          <Link to="/graduates" className="text-sm text-blue-600 hover:text-blue-700">
            View all
          </Link>
        </div>
        <div className="space-y-3">
          {recentGraduates.map((graduate) => (
            <Link
              key={graduate.id}
              to={`/graduates/${graduate.id}`}
              className="flex items-center justify-between p-4 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-blue-700 font-semibold">
                    {graduate.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-slate-900">{graduate.name}</p>
                  <p className="text-sm text-slate-600">
                    {graduate.field_of_study} • {graduate.university}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                    graduate.employment_status === 'employed'
                      ? 'bg-green-100 text-green-700'
                      : graduate.employment_status === 'seeking'
                      ? 'bg-orange-100 text-orange-700'
                      : 'bg-purple-100 text-purple-700'
                  }`}
                >
                  {graduate.employment_status === 'employed'
                    ? 'Employed'
                    : graduate.employment_status === 'seeking'
                    ? 'Seeking'
                    : 'Further Education'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-semibold text-slate-900 mb-2">Add New Graduate</h3>
          <p className="text-sm text-slate-600 mb-4">
            Register a new fresh graduate to the tracking system
          </p>
          <Link
            to="/add"
            className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add Graduate
          </Link>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-slate-900 mb-2">View Analytics</h3>
          <p className="text-sm text-slate-600 mb-4">
            Analyze graduate data with charts and statistics
          </p>
          <Link
            to="/analytics"
            className="inline-flex items-center justify-center px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
          >
            View Analytics
          </Link>
        </Card>
      </div>
    </div>
  );
}
