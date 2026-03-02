import { useGraduates } from '../context/GraduateContext';
import { Card } from '../components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ResponsiveContainer,
} from 'recharts';

export default function Analytics() {
  const { graduates } = useGraduates();

  // Employment Status Distribution
  const employmentData = [
    {
      name: 'Employed',
      value: graduates.filter(g => g.employment_status === 'employed').length,
    },
    {
      name: 'Job Seeking',
      value: graduates.filter(g => g.employment_status === 'seeking').length,
    },
    {
      name: 'Further Education',
      value: graduates.filter(g => g.employment_status === 'further_education').length,
    },
  ];

  const COLORS = ['#10b981', '#f59e0b', '#8b5cf6'];

  // Graduation Year Distribution
  const yearData = graduates.reduce((acc: any[], graduate) => {
    const existing = acc.find(item => item.year === graduate.graduation_year);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ year: graduate.graduation_year, count: 1 });
    }
    return acc;
  }, []).sort((a, b) => a.year - b.year);

  // Field of Study Distribution
  const fieldData = graduates.reduce((acc: any[], graduate) => {
    const existing = acc.find(item => item.field === graduate.field_of_study);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ field: graduate.field_of_study, count: 1 });
    }
    return acc;
  }, []).sort((a, b) => b.count - a.count).slice(0, 8);

  // University Distribution
  const universityData = graduates.reduce((acc: any[], graduate) => {
    const existing = acc.find(item => item.university === graduate.university);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ university: graduate.university, count: 1 });
    }
    return acc;
  }, []).sort((a, b) => b.count - a.count).slice(0, 5);

  // City Distribution
  const cityData = graduates.reduce((acc: any[], graduate) => {
    const existing = acc.find(item => item.city === graduate.city);
    if (existing) {
      existing.count++;
    } else {
      acc.push({ city: graduate.city, count: 1 });
    }
    return acc;
  }, []).sort((a, b) => b.count - a.count).slice(0, 10);

  // Average GPA by Field
  const gpaByField = graduates.reduce((acc: any, graduate) => {
    if (!acc[graduate.field_of_study]) {
      acc[graduate.field_of_study] = { total: 0, count: 0 };
    }
    acc[graduate.field_of_study].total += graduate.gpa;
    acc[graduate.field_of_study].count++;
    return acc;
  }, {});

  const avgGPAData = Object.entries(gpaByField)
    .map(([field, data]: [string, any]) => ({
      field: field.length > 20 ? field.substring(0, 20) + '...' : field,
      avgGPA: parseFloat((data.total / data.count).toFixed(2)),
    }))
    .sort((a, b) => b.avgGPA - a.avgGPA)
    .slice(0, 5);

  // Salary Distribution (for employed graduates)
  const employedWithSalary = graduates.filter(
    g => g.employment_status === 'employed' && g.salary
  );
  
  const avgSalary = employedWithSalary.length > 0
    ? employedWithSalary.reduce((sum, g) => sum + (g.salary || 0), 0) / employedWithSalary.length
    : 0;

  const minSalary = employedWithSalary.length > 0
    ? Math.min(...employedWithSalary.map(g => g.salary || 0))
    : 0;

  const maxSalary = employedWithSalary.length > 0
    ? Math.max(...employedWithSalary.map(g => g.salary || 0))
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-semibold text-slate-900">Analytics</h2>
        <p className="text-slate-600 mt-1">
          Comprehensive data analysis and visualizations
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <p className="text-sm text-slate-600">Total Graduates</p>
          <p className="text-3xl font-semibold text-slate-900 mt-2">{graduates.length}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-slate-600">Employment Rate</p>
          <p className="text-3xl font-semibold text-green-600 mt-2">
            {graduates.length > 0
              ? ((graduates.filter(g => g.employment_status === 'employed').length / graduates.length) * 100).toFixed(1)
              : 0}%
          </p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-slate-600">Avg. Salary (PHP)</p>
          <p className="text-3xl font-semibold text-slate-900 mt-2">
            ₱{avgSalary > 0 ? Math.round(avgSalary).toLocaleString() : '0'}
          </p>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Employment Status Pie Chart */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Employment Status Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={employmentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {employmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Graduates by Year */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Graduates by Graduation Year
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={yearData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Field of Study Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Top Fields of Study
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={fieldData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="field" type="category" width={120} />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* University Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Top Universities
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={universityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="university" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Charts Row 3 */}
      <div className="grid grid-cols-1 gap-6">
        {/* City Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Graduates by City
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={cityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="city" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Salary Statistics */}
      {employedWithSalary.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Salary Statistics (PHP)</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-slate-600">Minimum Salary</p>
              <p className="text-2xl font-semibold text-slate-900 mt-2">
                ₱{minSalary.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Average Salary</p>
              <p className="text-2xl font-semibold text-slate-900 mt-2">
                ₱{Math.round(avgSalary).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Maximum Salary</p>
              <p className="text-2xl font-semibold text-slate-900 mt-2">
                ₱{maxSalary.toLocaleString()}
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}