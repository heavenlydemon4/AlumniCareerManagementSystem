import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { useGraduates } from '../context/GraduateContext';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  Edit,
  Save,
  X,
} from 'lucide-react';
import { toast } from 'sonner';

export default function GraduateDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getGraduateById, updateGraduate } = useGraduates();
  const { user } = useAuth();
  
  const [isEditingJob, setIsEditingJob] = useState(false);
  const [jobTitle, setJobTitle] = useState('');
  const [jobCompany, setJobCompany] = useState('');

  if (!id) {
    return <div>Graduate not found</div>;
  }

  const graduate = getGraduateById(id);

  if (!graduate) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link to="/graduates" className="text-slate-600 hover:text-slate-900">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">Graduate Not Found</h2>
          </div>
        </div>
        <Card className="p-8 text-center">
          <p className="text-slate-600">The graduate you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/graduates')} className="mt-4">
            Back to All Graduates
          </Button>
        </Card>
      </div>
    );
  }

  // Check if user can edit (administrator or teacher)
  const canEdit = user?.role === 'administrator' || user?.role === 'teacher';

  const handleEditJob = () => {
    setJobTitle(graduate.current_job_title || '');
    setJobCompany(graduate.current_job_company || '');
    setIsEditingJob(true);
  };

  const handleSaveJob = () => {
    updateGraduate(id, {
      current_job_title: jobTitle.trim() || undefined,
      current_job_company: jobCompany.trim() || undefined,
    });
    setIsEditingJob(false);
    toast.success('Job information updated successfully!');
  };

  const handleCancelEdit = () => {
    setIsEditingJob(false);
    setJobTitle('');
    setJobCompany('');
  };

  const handleRemoveJob = () => {
    if (confirm('Are you sure you want to remove the current job information?')) {
      updateGraduate(id, {
        current_job_title: undefined,
        current_job_company: undefined,
      });
      toast.success('Job information removed');
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex items-start gap-3 sm:gap-4">
        <Link to="/graduates" className="text-slate-600 hover:text-slate-900 flex-shrink-0 mt-1">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 break-words">{graduate.name}</h2>
          <p className="text-slate-600 mt-1 text-sm sm:text-base">Graduate Profile</p>
        </div>
      </div>

      {/* Current Employment Information */}
      <Card className="p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <Briefcase className="w-5 h-5" />
            Current Employment
          </h3>
          {canEdit && !isEditingJob && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleEditJob}
              className="flex items-center gap-2"
            >
              <Edit className="w-4 h-4" />
              <span className="hidden sm:inline">Edit</span>
            </Button>
          )}
        </div>

        {isEditingJob ? (
          <div className="space-y-4">
            <div>
              <Label htmlFor="jobTitle">Job Title</Label>
              <Input
                id="jobTitle"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g., Software Engineer"
              />
            </div>
            <div>
              <Label htmlFor="jobCompany">Company Name</Label>
              <Input
                id="jobCompany"
                value={jobCompany}
                onChange={(e) => setJobCompany(e.target.value)}
                placeholder="e.g., Accenture Philippines"
              />
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleSaveJob}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Save className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button
                variant="outline"
                onClick={handleCancelEdit}
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div>
            {graduate.current_job_title || graduate.current_job_company ? (
              <div className="space-y-3">
                {graduate.current_job_title && (
                  <div>
                    <p className="text-sm text-slate-500">Job Title</p>
                    <p className="text-slate-900 font-medium">{graduate.current_job_title}</p>
                  </div>
                )}
                {graduate.current_job_company && (
                  <div>
                    <p className="text-sm text-slate-500">Company</p>
                    <p className="text-slate-900 font-medium">{graduate.current_job_company}</p>
                  </div>
                )}
                {canEdit && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleRemoveJob}
                    className="text-red-600 hover:text-red-700 mt-2"
                  >
                    Remove Job Information
                  </Button>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500 mb-4">No employment information added yet</p>
                {canEdit && (
                  <Button
                    onClick={handleEditJob}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Add Job Information
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Contact Information */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Contact Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 text-slate-600">
            <Mail className="w-5 h-5 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-sm text-slate-500">Email</p>
              <p className="text-slate-900 break-all">{graduate.email}</p>
            </div>
          </div>
          {graduate.phone && (
            <div className="flex items-center gap-3 text-slate-600">
              <Phone className="w-5 h-5 flex-shrink-0" />
              <div>
                <p className="text-sm text-slate-500">Phone</p>
                <p className="text-slate-900">{graduate.phone}</p>
              </div>
            </div>
          )}
          <div className="flex items-center gap-3 text-slate-600">
            <MapPin className="w-5 h-5 flex-shrink-0" />
            <div>
              <p className="text-sm text-slate-500">City</p>
              <p className="text-slate-900">{graduate.city}, Philippines</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Educational Information */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Educational Background</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-slate-600 mt-1 flex-shrink-0" />
            <div>
              <p className="text-sm text-slate-500">Graduation Year</p>
              <p className="text-slate-900 font-medium">{graduate.graduation_year}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Additional Information */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Additional Information</h3>
        <div className="flex items-start gap-3">
          <Calendar className="w-5 h-5 text-slate-600 mt-1 flex-shrink-0" />
          <div>
            <p className="text-sm text-slate-500">Date Added</p>
            <p className="text-slate-900">
              {new Date(graduate.date_added).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
