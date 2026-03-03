import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useGraduates } from '../context/GraduateContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

const PHILIPPINE_CITIES = [
  'Manila',
  'Quezon City',
  'Makati',
  'Pasig',
  'Taguig',
  'Mandaluyong',
  'Pasay',
  'Caloocan',
  'Las Piñas',
  'Muntinlupa',
  'Parañaque',
  'Valenzuela',
  'Malabon',
  'Navotas',
  'San Juan',
  'Marikina',
  'Pateros',
  'Cebu City',
  'Davao City',
  'Cagayan de Oro',
  'Zamboanga City',
  'Iloilo City',
  'Bacolod',
  'General Santos',
  'Baguio',
  'Angeles',
  'Antipolo',
  'Bacoor',
  'Dasmariñas',
];

// Generate year options
const generateYears = () => {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let year = currentYear + 5; year >= 2000; year--) {
    years.push(year);
  }
  return years;
};

export default function AddGraduate() {
  const navigate = useNavigate();
  const { addGraduate } = useGraduates();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    graduation_year: new Date().getFullYear(),
    city: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.city) {
      toast.error('Please fill in all required fields');
      return;
    }

    addGraduate({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      university: '',
      degree: '',
      field_of_study: '',
      graduation_year: formData.graduation_year,
      skills: [],
      employment_status: 'seeking',
      city: formData.city,
    });

    toast.success('Graduate added successfully!');
    navigate('/graduates');
  };

  const handleChange = (field: string, value: string | number) => {
    setFormData({ ...formData, [field]: value });
  };

  const years = generateYears();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/" className="text-slate-600 hover:text-slate-900">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">Add New Graduate</h2>
          <p className="text-slate-600 mt-1 text-sm sm:text-base">Register a fresh graduate to the tracking system</p>
        </div>
      </div>

      {/* Form */}
      <Card className="p-4 sm:p-6 lg:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Juan Dela Cruz"
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="juan@example.com"
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="+63-917-123-4567"
                />
              </div>
              <div>
                <Label htmlFor="city">City *</Label>
                <Select
                  value={formData.city}
                  onValueChange={(value) => handleChange('city', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    {PHILIPPINE_CITIES.sort().map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Educational Information */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Educational Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <Label htmlFor="graduation_year">Graduation Year</Label>
                <Select
                  value={formData.graduation_year.toString()}
                  onValueChange={(value) => handleChange('graduation_year', parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    {years.map((year) => (
                      <SelectItem key={year} value={year.toString()}>
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto">
              Add Graduate
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(-1)}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
