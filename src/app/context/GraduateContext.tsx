import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Graduate {
  id: string;
  name: string;
  email: string;
  phone: string;
  linkedin?: string;
  university: string;
  degree: string;
  field_of_study: string;
  graduation_year: number;
  skills: string[];
  employment_status: 'employed' | 'seeking' | 'further_education';
  current_company?: string;
  salary?: number;
  city: string;
  date_added: string;
  // SHS Background
  shs_school?: string;
  shs_graduation_year?: number;
  shs_strand?: string;
  // Documents & Requirements
  has_psa_birth_cert: boolean;
  has_diploma: boolean;
  has_tor: boolean;
  has_good_moral: boolean;
  has_shs_certificate: boolean;
  documents_notes?: string;
  // Current Employment
  current_job_title?: string;
  current_job_company?: string;
}

interface GraduateContextType {
  graduates: Graduate[];
  addGraduate: (graduate: Omit<Graduate, 'id' | 'date_added'>) => void;
  updateGraduate: (id: string, graduate: Partial<Graduate>) => void;
  deleteGraduate: (id: string) => void;
  getGraduateById: (id: string) => Graduate | undefined;
}

const GraduateContext = createContext<GraduateContextType | undefined>(undefined);

export function GraduateProvider({ children }: { children: ReactNode }) {
  const [graduates, setGraduates] = useState<Graduate[]>(() => {
    const stored = localStorage.getItem('graduates');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Migrate old data to include new document fields
        return parsed.map((grad: any) => ({
          ...grad,
          // SHS Background (with defaults if missing)
          shs_school: grad.shs_school || undefined,
          shs_graduation_year: grad.shs_graduation_year || undefined,
          shs_strand: grad.shs_strand || undefined,
          // Documents & Requirements (with defaults if missing)
          has_psa_birth_cert: grad.has_psa_birth_cert ?? false,
          has_diploma: grad.has_diploma ?? false,
          has_tor: grad.has_tor ?? false,
          has_good_moral: grad.has_good_moral ?? false,
          has_shs_certificate: grad.has_shs_certificate ?? false,
          documents_notes: grad.documents_notes || undefined,
          // Current Employment (with defaults if missing)
          current_job_title: grad.current_job_title || undefined,
          current_job_company: grad.current_job_company || undefined,
        }));
      } catch (e) {
        console.error('Error parsing stored graduates:', e);
        // Fall through to sample data
      }
    }
    // Sample data
    return [
      {
        id: '1',
        name: 'Maria Santos',
        email: 'maria.santos@email.com',
        phone: '+63-917-123-4567',
        linkedin: 'https://linkedin.com/in/maria-santos',
        university: 'University of the Philippines Diliman',
        degree: 'Bachelor of Science',
        field_of_study: 'Computer Science',
        graduation_year: 2025,
        skills: ['React', 'Python', 'Machine Learning'],
        employment_status: 'employed',
        current_company: 'Accenture Philippines',
        salary: 450000,
        city: 'Quezon City',
        date_added: '2025-01-15T10:00:00Z',
        // SHS Background
        shs_school: 'Manila Science High School',
        shs_graduation_year: 2021,
        shs_strand: 'STEM (Science, Technology, Engineering, and Mathematics)',
        // Documents & Requirements
        has_psa_birth_cert: true,
        has_diploma: true,
        has_tor: true,
        has_good_moral: true,
        has_shs_certificate: true,
        documents_notes: 'All documents are in order.',
        // Current Employment
        current_job_title: 'Software Engineer',
        current_job_company: 'Accenture Philippines',
      },
      {
        id: '2',
        name: 'Juan Dela Cruz',
        email: 'juan.delacruz@email.com',
        phone: '+63-917-234-5678',
        university: 'Ateneo de Manila University',
        degree: 'Bachelor of Arts',
        field_of_study: 'Business Administration',
        graduation_year: 2025,
        skills: ['Marketing', 'Finance', 'Data Analysis'],
        employment_status: 'seeking',
        city: 'Makati',
        date_added: '2025-02-01T14:30:00Z',
        // SHS Background
        shs_school: 'Pasay City National High School',
        shs_graduation_year: 2021,
        shs_strand: 'ABM (Accountancy, Business, and Management)',
        // Documents & Requirements
        has_psa_birth_cert: true,
        has_diploma: true,
        has_tor: false,
        has_good_moral: true,
        has_shs_certificate: true,
        documents_notes: 'TOR pending.',
      },
      {
        id: '3',
        name: 'Isabella Reyes',
        email: 'isabella.reyes@email.com',
        phone: '+63-917-345-6789',
        university: 'De La Salle University',
        degree: 'Bachelor of Science',
        field_of_study: 'Mechanical Engineering',
        graduation_year: 2024,
        skills: ['CAD', 'AutoCAD', 'Project Management'],
        employment_status: 'employed',
        current_company: 'Ayala Corporation',
        salary: 380000,
        city: 'Manila',
        date_added: '2024-12-10T09:15:00Z',
        // SHS Background
        shs_school: 'La Salle Green Hills',
        shs_graduation_year: 2020,
        shs_strand: 'STEM (Science, Technology, Engineering, and Mathematics)',
        // Documents & Requirements
        has_psa_birth_cert: true,
        has_diploma: true,
        has_tor: true,
        has_good_moral: true,
        has_shs_certificate: true,
        documents_notes: 'All documents verified.',
      },
      {
        id: '4',
        name: 'Carlos Garcia',
        email: 'carlos.garcia@email.com',
        phone: '+63-917-456-7890',
        university: 'University of Santo Tomas',
        degree: 'Bachelor of Science',
        field_of_study: 'Biology',
        graduation_year: 2025,
        skills: ['Research', 'Laboratory Techniques', 'Data Analysis'],
        employment_status: 'further_education',
        city: 'Manila',
        date_added: '2025-01-20T11:45:00Z',
        // SHS Background
        shs_school: 'University of Santo Tomas Senior High School',
        shs_graduation_year: 2021,
        shs_strand: 'STEM (Science, Technology, Engineering, and Mathematics)',
        // Documents & Requirements
        has_psa_birth_cert: true,
        has_diploma: true,
        has_tor: true,
        has_good_moral: true,
        has_shs_certificate: true,
        documents_notes: undefined,
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem('graduates', JSON.stringify(graduates));
  }, [graduates]);

  const addGraduate = (graduate: Omit<Graduate, 'id' | 'date_added'>) => {
    const newGraduate: Graduate = {
      ...graduate,
      id: Date.now().toString(),
      date_added: new Date().toISOString(),
    };
    setGraduates([...graduates, newGraduate]);
  };

  const updateGraduate = (id: string, updatedData: Partial<Graduate>) => {
    setGraduates(graduates.map(grad => 
      grad.id === id ? { ...grad, ...updatedData } : grad
    ));
  };

  const deleteGraduate = (id: string) => {
    setGraduates(graduates.filter(grad => grad.id !== id));
  };

  const getGraduateById = (id: string) => {
    return graduates.find(grad => grad.id === id);
  };

  return (
    <GraduateContext.Provider 
      value={{ 
        graduates, 
        addGraduate, 
        updateGraduate, 
        deleteGraduate,
        getGraduateById 
      }}
    >
      {children}
    </GraduateContext.Provider>
  );
}

export function useGraduates() {
  const context = useContext(GraduateContext);
  if (context === undefined) {
    throw new Error('useGraduates must be used within a GraduateProvider');
  }
  return context;
}