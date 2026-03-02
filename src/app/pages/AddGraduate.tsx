import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useGraduates } from '../context/GraduateContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';
import { ArrowLeft, X } from 'lucide-react';
import { Link } from 'react-router';

const PHILIPPINE_UNIVERSITIES = [
  'University of the Philippines Diliman',
  'University of the Philippines Manila',
  'University of the Philippines Los Baños',
  'Ateneo de Manila University',
  'De La Salle University',
  'University of Santo Tomas',
  'Polytechnic University of the Philippines',
  'Mapúa University',
  'Far Eastern University',
  'Adamson University',
  'University of San Carlos',
  'Silliman University',
  'Xavier University - Ateneo de Cagayan',
  'Central Philippine University',
  'Mindanao State University',
  'University of the Philippines Cebu',
  'University of the Philippines Mindanao',
  'Ateneo de Davao University',
  'Ateneo de Zamboanga University',
  'Saint Louis University',
  'University of San Jose-Recoletos',
  'Technological Institute of the Philippines',
  'Philippine Normal University',
  'Lyceum of the Philippines University',
  'National University',
];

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

const DEGREES = [
  'Bachelor of Science',
  'Bachelor of Arts',
  'Bachelor of Engineering',
  'Bachelor of Technology',
  'Bachelor of Business Administration',
  'Bachelor of Commerce',
  'Bachelor of Education',
  'Bachelor of Fine Arts',
  'Bachelor of Architecture',
  'Bachelor of Laws',
];

// Mapping of degrees to their applicable fields of study
const DEGREE_TO_FIELDS: { [key: string]: string[] } = {
  'Bachelor of Science': [
    'Computer Science',
    'Information Technology',
    'Data Science',
    'Cybersecurity',
    'Psychology',
    'Nursing',
    'Medicine',
  ],
  'Bachelor of Arts': [
    'Psychology',
    'Communication',
    'Journalism',
    'Fine Arts',
  ],
  'Bachelor of Engineering': [
    'Civil Engineering',
    'Mechanical Engineering',
    'Electrical Engineering',
    'Chemical Engineering',
  ],
  'Bachelor of Technology': [
    'Software Engineering',
    'Information Technology',
    'Computer Science',
  ],
  'Bachelor of Business Administration': [
    'Business Administration',
    'Marketing',
    'Finance',
    'Economics',
  ],
  'Bachelor of Commerce': [
    'Accounting',
    'Finance',
    'Economics',
    'Business Administration',
  ],
  'Bachelor of Education': [
    'Education',
  ],
  'Bachelor of Fine Arts': [
    'Fine Arts',
    'Graphic Design',
  ],
  'Bachelor of Architecture': [
    'Architecture',
  ],
  'Bachelor of Laws': [
    'Law',
  ],
};

const FIELDS_OF_STUDY = [
  'Computer Science',
  'Information Technology',
  'Software Engineering',
  'Data Science',
  'Cybersecurity',
  'Business Administration',
  'Marketing',
  'Accounting',
  'Finance',
  'Economics',
  'Psychology',
  'Nursing',
  'Medicine',
  'Civil Engineering',
  'Mechanical Engineering',
  'Electrical Engineering',
  'Chemical Engineering',
  'Architecture',
  'Education',
  'Communication',
  'Journalism',
  'Fine Arts',
  'Graphic Design',
  'Hotel Management',
  'Tourism',
  'Law',
];

const SKILLS_BY_FIELD: { [key: string]: string[] } = {
  'Computer Science': [
    'Java', 'Python', 'C++', 'JavaScript', 'React', 'Node.js', 'SQL', 'MongoDB',
    'Data Structures', 'Algorithms', 'Machine Learning', 'Web Development', 'Mobile Development'
  ],
  'Information Technology': [
    'HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Linux', 'Windows Server',
    'Network Administration', 'System Administration', 'Cloud Computing', 'AWS', 'Azure'
  ],
  'Software Engineering': [
    'Java', 'C#', 'Python', 'Git', 'Agile', 'Scrum', 'DevOps', 'CI/CD',
    'Software Testing', 'Design Patterns', 'Microservices', 'REST API', 'Docker', 'Kubernetes'
  ],
  'Data Science': [
    'Python', 'R', 'SQL', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'PyTorch',
    'Machine Learning', 'Deep Learning', 'Statistics', 'Data Visualization', 'Tableau', 'Power BI'
  ],
  'Cybersecurity': [
    'Network Security', 'Penetration Testing', 'Ethical Hacking', 'Cryptography',
    'Firewall', 'SIEM', 'Incident Response', 'Security Auditing', 'Linux', 'Python'
  ],
  'Business Administration': [
    'Leadership', 'Project Management', 'Strategic Planning', 'Operations Management',
    'Business Analysis', 'MS Office', 'Excel', 'Communication', 'Negotiation', 'Problem Solving'
  ],
  'Marketing': [
    'Digital Marketing', 'Social Media Marketing', 'SEO', 'Content Marketing', 'Email Marketing',
    'Google Analytics', 'Facebook Ads', 'Google Ads', 'Marketing Strategy', 'Brand Management'
  ],
  'Accounting': [
    'Financial Accounting', 'Auditing', 'Taxation', 'QuickBooks', 'SAP', 'Excel',
    'Financial Analysis', 'Bookkeeping', 'GAAP', 'IFRS', 'Cost Accounting'
  ],
  'Finance': [
    'Financial Analysis', 'Investment Banking', 'Portfolio Management', 'Risk Management',
    'Excel', 'Bloomberg Terminal', 'Financial Modeling', 'Valuation', 'Trading', 'Derivatives'
  ],
  'Psychology': [
    'Counseling', 'Research Methods', 'Statistical Analysis', 'SPSS', 'Clinical Assessment',
    'Psychotherapy', 'Behavioral Analysis', 'Cognitive Assessment', 'Report Writing'
  ],
  'Nursing': [
    'Patient Care', 'Clinical Skills', 'Medical Terminology', 'Vital Signs Monitoring',
    'IV Therapy', 'Wound Care', 'Medication Administration', 'Emergency Care', 'EMR Systems'
  ],
  'Civil Engineering': [
    'AutoCAD', 'Structural Analysis', 'Construction Management', 'Project Management',
    'Site Planning', 'Building Codes', 'Surveying', 'Cost Estimation', 'BIM', 'ETABS', 'SAP2000'
  ],
  'Mechanical Engineering': [
    'CAD', 'SolidWorks', 'AutoCAD', 'Thermodynamics', 'Fluid Mechanics', 'Manufacturing',
    'Machine Design', '3D Modeling', 'FEA', 'HVAC', 'Materials Science'
  ],
  'Electrical Engineering': [
    'Circuit Design', 'PCB Design', 'PLC Programming', 'MATLAB', 'Power Systems',
    'Electronics', 'Control Systems', 'Signal Processing', 'Embedded Systems', 'Arduino'
  ],
  'Architecture': [
    'AutoCAD', 'SketchUp', 'Revit', 'Rhino', '3ds Max', 'Photoshop', 'Illustrator',
    'Building Design', 'Site Planning', '3D Visualization', 'BIM', 'Sustainable Design'
  ],
  'Education': [
    'Lesson Planning', 'Classroom Management', 'Curriculum Development', 'Assessment',
    'Educational Technology', 'MS Office', 'Google Classroom', 'Student Engagement', 'Communication'
  ],
  'Graphic Design': [
    'Photoshop', 'Illustrator', 'InDesign', 'Figma', 'Adobe XD', 'CorelDRAW',
    'Typography', 'Branding', 'Layout Design', 'Color Theory', 'UI/UX Design'
  ],
};

const SHS_STRANDS = [
  'STEM (Science, Technology, Engineering, and Mathematics)',
  'ABM (Accountancy, Business, and Management)',
  'HUMSS (Humanities and Social Sciences)',
  'GAS (General Academic Strand)',
  'TVL - Home Economics',
  'TVL - Agri-Fishery Arts',
  'TVL - Industrial Arts',
  'TVL - ICT',
  'Arts and Design',
  'Sports',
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
    linkedin: '',
    university: '',
    degree: '',
    field_of_study: '',
    graduation_year: new Date().getFullYear(),
    employment_status: 'seeking' as 'employed' | 'seeking' | 'further_education',
    current_company: '',
    salary: '',
    city: '',
    // SHS Background
    shs_school: '',
    shs_graduation_year: new Date().getFullYear() - 4,
    shs_strand: '',
    // Documents
    has_psa_birth_cert: false,
    has_diploma: false,
    has_tor: false,
    has_good_moral: false,
    has_shs_certificate: false,
    documents_notes: '',
  });

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState('');
  const [suggestedSkills, setSuggestedSkills] = useState<string[]>([]);
  const [availableFields, setAvailableFields] = useState<string[]>(FIELDS_OF_STUDY);

  // Update available fields when degree changes
  useEffect(() => {
    if (formData.degree) {
      const fields = DEGREE_TO_FIELDS[formData.degree] || [];
      setAvailableFields(fields);
      // Clear field of study if it's not compatible with new degree
      if (formData.field_of_study && !fields.includes(formData.field_of_study)) {
        setFormData({ ...formData, field_of_study: '' });
        setSuggestedSkills([]);
        setSelectedSkills([]);
      }
    } else {
      setAvailableFields(FIELDS_OF_STUDY);
    }
  }, [formData.degree]);

  // Update suggested skills when field of study changes
  useEffect(() => {
    if (formData.field_of_study) {
      const skills = SKILLS_BY_FIELD[formData.field_of_study] || [];
      setSuggestedSkills(skills);
    } else {
      setSuggestedSkills([]);
    }
  }, [formData.field_of_study]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.university || !formData.field_of_study || !formData.city) {
      toast.error('Please fill in all required fields');
      return;
    }

    addGraduate({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      linkedin: formData.linkedin || undefined,
      university: formData.university,
      degree: formData.degree,
      field_of_study: formData.field_of_study,
      graduation_year: formData.graduation_year,
      skills: selectedSkills,
      employment_status: formData.employment_status,
      current_company: formData.current_company || undefined,
      salary: formData.salary ? parseFloat(formData.salary) : undefined,
      city: formData.city,
      // SHS Background
      shs_school: formData.shs_school,
      shs_graduation_year: formData.shs_graduation_year,
      shs_strand: formData.shs_strand,
      // Documents
      has_psa_birth_cert: formData.has_psa_birth_cert,
      has_diploma: formData.has_diploma,
      has_tor: formData.has_tor,
      has_good_moral: formData.has_good_moral,
      has_shs_certificate: formData.has_shs_certificate,
      documents_notes: formData.documents_notes,
    });

    toast.success('Graduate added successfully!');
    navigate('/graduates');
  };

  const handleChange = (field: string, value: string | number | boolean) => {
    setFormData({ ...formData, [field]: value });
  };

  const addSkill = (skill: string) => {
    if (skill && !selectedSkills.includes(skill)) {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const removeSkill = (skill: string) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skill));
  };

  const addCustomSkill = () => {
    if (customSkill.trim()) {
      addSkill(customSkill.trim());
      setCustomSkill('');
    }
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
          <h2 className="text-3xl font-semibold text-slate-900">Add New Graduate</h2>
          <p className="text-slate-600 mt-1">Register a fresh graduate to the tracking system</p>
        </div>
      </div>

      {/* Form */}
      <Card className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                <Label htmlFor="linkedin">LinkedIn Profile</Label>
                <Input
                  id="linkedin"
                  value={formData.linkedin}
                  onChange={(e) => handleChange('linkedin', e.target.value)}
                  placeholder="https://www.linkedin.com/in/juandelacruz"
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="university">University *</Label>
                <Select
                  value={formData.university}
                  onValueChange={(value) => handleChange('university', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select university" />
                  </SelectTrigger>
                  <SelectContent>
                    {PHILIPPINE_UNIVERSITIES.map((university) => (
                      <SelectItem key={university} value={university}>
                        {university}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="degree">Degree</Label>
                <Select
                  value={formData.degree}
                  onValueChange={(value) => handleChange('degree', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select degree" />
                  </SelectTrigger>
                  <SelectContent>
                    {DEGREES.map((degree) => (
                      <SelectItem key={degree} value={degree}>
                        {degree}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="field_of_study">Field of Study *</Label>
                <Select
                  value={formData.field_of_study}
                  onValueChange={(value) => handleChange('field_of_study', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select field of study" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableFields.map((field) => (
                      <SelectItem key={field} value={field}>
                        {field}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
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

              {/* Skills Section */}
              <div className="md:col-span-2">
                <Label>Skills</Label>
                <div className="space-y-3 mt-2">
                  {/* Selected Skills */}
                  {selectedSkills.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {selectedSkills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="bg-blue-100 text-blue-700 px-3 py-1 flex items-center gap-2"
                        >
                          {skill}
                          <button
                            type="button"
                            onClick={() => removeSkill(skill)}
                            className="hover:text-blue-900"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Suggested Skills */}
                  {suggestedSkills.length > 0 && (
                    <div>
                      <p className="text-sm text-slate-600 mb-2">Suggested skills for {formData.field_of_study}:</p>
                      <div className="flex flex-wrap gap-2">
                        {suggestedSkills
                          .filter((skill) => !selectedSkills.includes(skill))
                          .map((skill) => (
                            <Badge
                              key={skill}
                              variant="outline"
                              className="cursor-pointer hover:bg-slate-100"
                              onClick={() => addSkill(skill)}
                            >
                              + {skill}
                            </Badge>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* Add Custom Skill */}
                  <div className="flex gap-2">
                    <Input
                      value={customSkill}
                      onChange={(e) => setCustomSkill(e.target.value)}
                      placeholder="Add custom skill"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addCustomSkill();
                        }
                      }}
                    />
                    <Button type="button" variant="outline" onClick={addCustomSkill}>
                      Add
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SHS Background */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">SHS Background</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="shs_school">SHS School</Label>
                <Input
                  id="shs_school"
                  value={formData.shs_school}
                  onChange={(e) => handleChange('shs_school', e.target.value)}
                  placeholder="Manila Science High School"
                />
              </div>
              <div>
                <Label htmlFor="shs_graduation_year">SHS Graduation Year</Label>
                <Select
                  value={formData.shs_graduation_year.toString()}
                  onValueChange={(value) => handleChange('shs_graduation_year', parseInt(value))}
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
              <div>
                <Label htmlFor="shs_strand">SHS Strand</Label>
                <Select
                  value={formData.shs_strand}
                  onValueChange={(value) => handleChange('shs_strand', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select SHS Strand" />
                  </SelectTrigger>
                  <SelectContent>
                    {SHS_STRANDS.map((strand) => (
                      <SelectItem key={strand} value={strand}>
                        {strand}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Documents */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Documents & Requirements</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="has_psa_birth_cert"
                  checked={formData.has_psa_birth_cert}
                  onCheckedChange={(checked) => handleChange('has_psa_birth_cert', checked)}
                />
                <Label htmlFor="has_psa_birth_cert" className="cursor-pointer">PSA Birth Certificate</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="has_diploma"
                  checked={formData.has_diploma}
                  onCheckedChange={(checked) => handleChange('has_diploma', checked)}
                />
                <Label htmlFor="has_diploma" className="cursor-pointer">Diploma</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="has_tor"
                  checked={formData.has_tor}
                  onCheckedChange={(checked) => handleChange('has_tor', checked)}
                />
                <Label htmlFor="has_tor" className="cursor-pointer">Transcript of Records (TOR)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="has_good_moral"
                  checked={formData.has_good_moral}
                  onCheckedChange={(checked) => handleChange('has_good_moral', checked)}
                />
                <Label htmlFor="has_good_moral" className="cursor-pointer">Good Moral Character Certificate</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="has_shs_certificate"
                  checked={formData.has_shs_certificate}
                  onCheckedChange={(checked) => handleChange('has_shs_certificate', checked)}
                />
                <Label htmlFor="has_shs_certificate" className="cursor-pointer">SHS Graduation Certificate</Label>
              </div>
              <div className="col-span-full">
                <Label htmlFor="documents_notes">Additional Notes</Label>
                <Textarea
                  id="documents_notes"
                  value={formData.documents_notes}
                  onChange={(e) => handleChange('documents_notes', e.target.value)}
                  placeholder="Additional notes about documents"
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Employment Information */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Employment Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="employment_status">Employment Status</Label>
                <Select
                  value={formData.employment_status}
                  onValueChange={(value: 'employed' | 'seeking' | 'further_education') =>
                    handleChange('employment_status', value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employed">Employed</SelectItem>
                    <SelectItem value="seeking">Job Seeking</SelectItem>
                    <SelectItem value="further_education">Further Education</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {formData.employment_status === 'employed' && (
                <>
                  <div>
                    <Label htmlFor="current_company">Current Company</Label>
                    <Input
                      id="current_company"
                      value={formData.current_company}
                      onChange={(e) => handleChange('current_company', e.target.value)}
                      placeholder="Accenture Philippines"
                    />
                  </div>
                  <div>
                    <Label htmlFor="salary">Salary (Annual in PHP)</Label>
                    <Input
                      id="salary"
                      type="number"
                      value={formData.salary}
                      onChange={(e) => handleChange('salary', e.target.value)}
                      placeholder="450000"
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
              Add Graduate
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(-1)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}