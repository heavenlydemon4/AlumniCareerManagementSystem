import { useState } from 'react';
import { useGraduates } from '../context/GraduateContext';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import { Link } from 'react-router';
import { Search, Eye, Trash2, Filter } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { toast } from 'sonner';

export default function AllGraduates() {
  const { graduates, deleteGraduate } = useGraduates();
  const [searchQuery, setSearchQuery] = useState('');
  const [yearFilter, setYearFilter] = useState<string>('all');

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      deleteGraduate(id);
      toast.success('Graduate deleted successfully');
    }
  };

  // Get unique graduation years for filter
  const graduationYears = Array.from(
    new Set(graduates.map(g => g.graduation_year))
  ).sort((a, b) => b - a);

  // Filter graduates
  const filteredGraduates = graduates.filter(graduate => {
    const matchesSearch =
      graduate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      graduate.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      graduate.city.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesYear =
      yearFilter === 'all' || graduate.graduation_year.toString() === yearFilter;

    return matchesSearch && matchesYear;
  });

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">All Graduates</h2>
          <p className="text-slate-600 mt-1 text-sm sm:text-base">
            Manage and view all registered fresh graduates
          </p>
        </div>
        <Link to="/add">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto">
            Add New Graduate
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card className="p-4 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                placeholder="Search graduates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div>
            <Select value={yearFilter} onValueChange={setYearFilter}>
              <SelectTrigger>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  <SelectValue placeholder="Filter by year" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                {graduationYears.map(year => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Results Count */}
      <div className="text-sm text-slate-600">
        Showing {filteredGraduates.length} of {graduates.length} graduates
      </div>

      {/* Mobile Card View */}
      <div className="block lg:hidden space-y-4">
        {filteredGraduates.length === 0 ? (
          <Card className="p-8 text-center text-slate-500">
            No graduates found
          </Card>
        ) : (
          filteredGraduates.map((graduate) => (
            <Card key={graduate.id} className="p-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 truncate">{graduate.name}</p>
                    {graduate.current_job_title && (
                      <p className="text-sm text-blue-600 truncate">
                        {graduate.current_job_title}
                        {graduate.current_job_company && ` at ${graduate.current_job_company}`}
                      </p>
                    )}
                    <p className="text-sm text-slate-500 truncate">{graduate.email}</p>
                  </div>
                </div>
                <div className="text-sm text-slate-600 space-y-1">
                  <p><span className="font-medium">Year:</span> {graduate.graduation_year}</p>
                  <p><span className="font-medium">City:</span> {graduate.city}</p>
                  {graduate.phone && <p><span className="font-medium">Phone:</span> {graduate.phone}</p>}
                </div>
                <div className="flex gap-2 pt-2 border-t border-slate-200">
                  <Link to={`/graduates/${graduate.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(graduate.id, graduate.name)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Desktop Table View */}
      <Card className="hidden lg:block overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Current Position</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Graduation Year</TableHead>
              <TableHead>City</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredGraduates.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-slate-500">
                  No graduates found
                </TableCell>
              </TableRow>
            ) : (
              filteredGraduates.map((graduate) => (
                <TableRow key={graduate.id}>
                  <TableCell>
                    <p className="font-medium text-slate-900">{graduate.name}</p>
                  </TableCell>
                  <TableCell>
                    {graduate.current_job_title ? (
                      <div>
                        <p className="text-sm font-medium text-blue-600">{graduate.current_job_title}</p>
                        {graduate.current_job_company && (
                          <p className="text-xs text-slate-500">{graduate.current_job_company}</p>
                        )}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-400">Not specified</p>
                    )}
                  </TableCell>
                  <TableCell>
                    <p className="text-sm text-slate-600">{graduate.email}</p>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm text-slate-600">{graduate.phone || 'N/A'}</p>
                  </TableCell>
                  <TableCell>{graduate.graduation_year}</TableCell>
                  <TableCell>{graduate.city}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Link to={`/graduates/${graduate.id}`}>
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(graduate.id, graduate.name)}
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}