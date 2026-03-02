import { useParams, useNavigate, Link } from 'react-router';
import { useGraduates } from '../context/GraduateContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  DollarSign,
  Calendar,
  Award,
  FileCheck,
  School,
  Linkedin,
} from 'lucide-react';

export default function GraduateDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getGraduateById } = useGraduates();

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
            <h2 className="text-3xl font-semibold text-slate-900">Graduate Not Found</h2>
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/graduates" className="text-slate-600 hover:text-slate-900">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1">
          <h2 className="text-3xl font-semibold text-slate-900">{graduate.name}</h2>
          <p className="text-slate-600 mt-1">{graduate.field_of_study}</p>
        </div>
        <Badge
          className={
            graduate.employment_status === 'employed'
              ? 'bg-green-100 text-green-700'
              : graduate.employment_status === 'seeking'
              ? 'bg-orange-100 text-orange-700'
              : 'bg-purple-100 text-purple-700'
          }
        >
          {graduate.employment_status === 'employed'
            ? 'Employed'
            : graduate.employment_status === 'seeking'
            ? 'Job Seeking'
            : 'Further Education'}
        </Badge>
      </div>

      {/* Contact Information */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Contact Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 text-slate-600">
            <Mail className="w-5 h-5" />
            <div>
              <p className="text-sm text-slate-500">Email</p>
              <p className="text-slate-900">{graduate.email}</p>
            </div>
          </div>
          {graduate.phone && (
            <div className="flex items-center gap-3 text-slate-600">
              <Phone className="w-5 h-5" />
              <div>
                <p className="text-sm text-slate-500">Phone</p>
                <p className="text-slate-900">{graduate.phone}</p>
              </div>
            </div>
          )}
          <div className="flex items-center gap-3 text-slate-600">
            <MapPin className="w-5 h-5" />
            <div>
              <p className="text-sm text-slate-500">City</p>
              <p className="text-slate-900">{graduate.city}, Philippines</p>
            </div>
          </div>
          {graduate.linkedin && (
            <div className="flex items-center gap-3 text-slate-600">
              <Linkedin className="w-5 h-5" />
              <div>
                <p className="text-sm text-slate-500">LinkedIn</p>
                <a
                  href={graduate.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  View Profile
                </a>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Educational Information */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Educational Background</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3">
            <GraduationCap className="w-5 h-5 text-slate-600 mt-1" />
            <div>
              <p className="text-sm text-slate-500">University</p>
              <p className="text-slate-900 font-medium">{graduate.university}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Award className="w-5 h-5 text-slate-600 mt-1" />
            <div>
              <p className="text-sm text-slate-500">Degree</p>
              <p className="text-slate-900 font-medium">{graduate.degree || 'N/A'}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <GraduationCap className="w-5 h-5 text-slate-600 mt-1" />
            <div>
              <p className="text-sm text-slate-500">Field of Study</p>
              <p className="text-slate-900 font-medium">{graduate.field_of_study}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-slate-600 mt-1" />
            <div>
              <p className="text-sm text-slate-500">Graduation Year</p>
              <p className="text-slate-900 font-medium">{graduate.graduation_year}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Skills */}
      {graduate.skills.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {graduate.skills.map((skill, index) => (
              <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-700">
                {skill}
              </Badge>
            ))}
          </div>
        </Card>
      )}

      {/* SHS Background */}
      {(graduate.shs_school || graduate.shs_strand || graduate.shs_graduation_year) && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">SHS Background</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {graduate.shs_school && (
              <div className="flex items-start gap-3">
                <School className="w-5 h-5 text-slate-600 mt-1" />
                <div>
                  <p className="text-sm text-slate-500">SHS School</p>
                  <p className="text-slate-900 font-medium">{graduate.shs_school}</p>
                </div>
              </div>
            )}
            {graduate.shs_graduation_year && (
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-slate-600 mt-1" />
                <div>
                  <p className="text-sm text-slate-500">SHS Graduation Year</p>
                  <p className="text-slate-900 font-medium">{graduate.shs_graduation_year}</p>
                </div>
              </div>
            )}
            {graduate.shs_strand && (
              <div className="flex items-start gap-3 md:col-span-2">
                <Award className="w-5 h-5 text-slate-600 mt-1" />
                <div>
                  <p className="text-sm text-slate-500">SHS Strand</p>
                  <p className="text-slate-900 font-medium">{graduate.shs_strand}</p>
                </div>
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Documents & Requirements */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Documents & Requirements</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <FileCheck className={`w-5 h-5 ${graduate.has_psa_birth_cert ? 'text-green-600' : 'text-slate-400'}`} />
            <div>
              <p className="text-sm text-slate-500">PSA Birth Certificate</p>
              <p className={`font-medium ${graduate.has_psa_birth_cert ? 'text-green-600' : 'text-slate-400'}`}>
                {graduate.has_psa_birth_cert ? 'Submitted' : 'Not Submitted'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FileCheck className={`w-5 h-5 ${graduate.has_diploma ? 'text-green-600' : 'text-slate-400'}`} />
            <div>
              <p className="text-sm text-slate-500">Diploma</p>
              <p className={`font-medium ${graduate.has_diploma ? 'text-green-600' : 'text-slate-400'}`}>
                {graduate.has_diploma ? 'Submitted' : 'Not Submitted'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FileCheck className={`w-5 h-5 ${graduate.has_tor ? 'text-green-600' : 'text-slate-400'}`} />
            <div>
              <p className="text-sm text-slate-500">Transcript of Records (TOR)</p>
              <p className={`font-medium ${graduate.has_tor ? 'text-green-600' : 'text-slate-400'}`}>
                {graduate.has_tor ? 'Submitted' : 'Not Submitted'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FileCheck className={`w-5 h-5 ${graduate.has_good_moral ? 'text-green-600' : 'text-slate-400'}`} />
            <div>
              <p className="text-sm text-slate-500">Good Moral Certificate</p>
              <p className={`font-medium ${graduate.has_good_moral ? 'text-green-600' : 'text-slate-400'}`}>
                {graduate.has_good_moral ? 'Submitted' : 'Not Submitted'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FileCheck className={`w-5 h-5 ${graduate.has_shs_certificate ? 'text-green-600' : 'text-slate-400'}`} />
            <div>
              <p className="text-sm text-slate-500">SHS Certificate</p>
              <p className={`font-medium ${graduate.has_shs_certificate ? 'text-green-600' : 'text-slate-400'}`}>
                {graduate.has_shs_certificate ? 'Submitted' : 'Not Submitted'}
              </p>
            </div>
          </div>
        </div>
        {graduate.documents_notes && (
          <div className="mt-4 pt-4 border-t">
            <p className="text-sm text-slate-500">Notes</p>
            <p className="text-slate-900 mt-1">{graduate.documents_notes}</p>
          </div>
        )}
      </Card>

      {/* Employment Information */}
      {graduate.employment_status === 'employed' && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Employment Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {graduate.current_company && (
              <div className="flex items-start gap-3">
                <Briefcase className="w-5 h-5 text-slate-600 mt-1" />
                <div>
                  <p className="text-sm text-slate-500">Current Company</p>
                  <p className="text-slate-900 font-medium">{graduate.current_company}</p>
                </div>
              </div>
            )}
            {graduate.salary && (
              <div className="flex items-start gap-3">
                <DollarSign className="w-5 h-5 text-slate-600 mt-1" />
                <div>
                  <p className="text-sm text-slate-500">Annual Salary (PHP)</p>
                  <p className="text-slate-900 font-medium">
                    ₱{graduate.salary.toLocaleString()}
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Additional Information */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Additional Information</h3>
        <div className="flex items-start gap-3">
          <Calendar className="w-5 h-5 text-slate-600 mt-1" />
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