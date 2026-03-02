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
import { Badge } from '../components/ui/badge';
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
  const [statusFilter, setStatusFilter] = useState<string>('all');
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
      graduate.university.toLowerCase().includes(searchQuery.toLowerCase()) ||
      graduate.field_of_study.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === 'all' || graduate.employment_status === statusFilter;

    const matchesYear =
      yearFilter === 'all' || graduate.graduation_year.toString() === yearFilter;

    return matchesSearch && matchesStatus && matchesYear;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-slate-900">All Graduates</h2>
          <p className="text-slate-600 mt-1">
            Manage and view all registered fresh graduates
          </p>
        </div>
        <Link to="/add">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            Add New Graduate
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                placeholder="Search by name, email, university..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  <SelectValue placeholder="Filter by status" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="employed">Employed</SelectItem>
                <SelectItem value="seeking">Job Seeking</SelectItem>
                <SelectItem value="further_education">Further Education</SelectItem>
              </SelectContent>
            </Select>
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

      {/* Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>University</TableHead>
              <TableHead>Field of Study</TableHead>
              <TableHead>Year</TableHead>
              <TableHead>City</TableHead>
              <TableHead>Status</TableHead>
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
                    <div>
                      <p className="font-medium text-slate-900">{graduate.name}</p>
                      <p className="text-sm text-slate-500">{graduate.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>{graduate.university}</TableCell>
                  <TableCell>{graduate.field_of_study}</TableCell>
                  <TableCell>{graduate.graduation_year}</TableCell>
                  <TableCell>{graduate.city}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        graduate.employment_status === 'employed'
                          ? 'default'
                          : graduate.employment_status === 'seeking'
                          ? 'secondary'
                          : 'outline'
                      }
                      className={
                        graduate.employment_status === 'employed'
                          ? 'bg-green-100 text-green-700 hover:bg-green-100'
                          : graduate.employment_status === 'seeking'
                          ? 'bg-orange-100 text-orange-700 hover:bg-orange-100'
                          : 'bg-purple-100 text-purple-700 hover:bg-purple-100'
                      }
                    >
                      {graduate.employment_status === 'employed'
                        ? 'Employed'
                        : graduate.employment_status === 'seeking'
                        ? 'Seeking'
                        : 'Education'}
                    </Badge>
                  </TableCell>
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