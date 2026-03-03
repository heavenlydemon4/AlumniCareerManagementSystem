import { useGraduates } from '../context/GraduateContext';
import { Card } from '../components/ui/card';
import { Users, GraduationCap } from 'lucide-react';
import { Link } from 'react-router';

export default function Dashboard() {
  const { graduates } = useGraduates();

  const recentGraduates = graduates
    .sort((a, b) => new Date(b.date_added).getTime() - new Date(a.date_added).getTime())
    .slice(0, 10);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">Dashboard</h2>
        <p className="text-slate-600 mt-1 text-sm sm:text-base">Overview of fresh graduate tracking system</p>
      </div>

      {/* Total Graduates Card */}
      <Card className="p-4 sm:p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-600">Total Graduates</p>
            <p className="text-4xl sm:text-5xl font-semibold text-slate-900 mt-2">{graduates.length}</p>
            <p className="text-sm text-slate-600 mt-2">
              Registered in the system
            </p>
          </div>
          <div className="bg-blue-500 w-12 h-12 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center flex-shrink-0">
            <Users className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
          </div>
        </div>
        <Link to="/graduates" className="text-sm text-blue-600 hover:text-blue-700 mt-4 inline-block">
          View all graduates →
        </Link>
      </Card>

      {/* All Graduates List */}
      <Card className="p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900">All Graduates</h3>
          <Link to="/graduates" className="text-sm text-blue-600 hover:text-blue-700">
            View all
          </Link>
        </div>
        
        {graduates.length === 0 ? (
          <div className="text-center py-12">
            <GraduationCap className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 mb-4">No graduates registered yet</p>
            <Link
              to="/add"
              className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add First Graduate
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentGraduates.map((graduate) => (
              <Link
                key={graduate.id}
                to={`/graduates/${graduate.id}`}
                className="flex items-center justify-between p-3 sm:p-4 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
              >
                <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-700 font-semibold text-sm sm:text-base">
                      {graduate.name.charAt(0)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-slate-900 truncate">{graduate.name}</p>
                    {graduate.current_job_title && (
                      <p className="text-xs sm:text-sm text-blue-600 truncate">
                        {graduate.current_job_title}
                        {graduate.current_job_company && ` at ${graduate.current_job_company}`}
                      </p>
                    )}
                    <p className="text-xs sm:text-sm text-slate-600 truncate">
                      {graduate.email} • {graduate.city}
                    </p>
                    <p className="text-xs text-slate-500">
                      Graduated: {graduate.graduation_year}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Card>

      {/* Quick Action */}
      <Card className="p-4 sm:p-6">
        <h3 className="font-semibold text-slate-900 mb-2">Add New Graduate</h3>
        <p className="text-sm text-slate-600 mb-4">
          Register a new fresh graduate to the tracking system
        </p>
        <Link
          to="/add"
          className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors w-full sm:w-auto"
        >
          Add Graduate
        </Link>
      </Card>
    </div>
  );
}