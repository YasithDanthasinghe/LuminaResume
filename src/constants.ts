import { Theme, TemplateId } from './types';

export const THEMES: Theme[] = [
  {
    id: 'classic',
    name: 'Classic White',
    background: '#FFFFFF',
    primary: '#1A1A1A', // Slate 900
    secondary: '#4B5563', // Gray 600
    text: '#111827', // Gray 900
    accent: '#3B82F6', // Blue 500
  },
  {
    id: 'modern-blue',
    name: 'Modern Blue',
    background: '#F8FAFC',
    primary: '#1E40AF', // Blue 800
    secondary: '#64748B', // Slate 500
    text: '#0F172A', // Slate 900
    accent: '#2563EB', // Blue 600
  },
  {
    id: 'midnight',
    name: 'Midnight',
    background: '#0F172A',
    primary: '#38BDF8', // Sky 400
    secondary: '#94A3B8', // Slate 400
    text: '#F8FAFC', // Slate 50
    accent: '#0EA5E9', // Sky 500
  },
  {
    id: 'emerald',
    name: 'Emerald Garden',
    background: '#FCFDFB',
    primary: '#065F46', // Emerald 800
    secondary: '#6B7280', // Gray 500
    text: '#064E3B', // Emerald 900
    accent: '#10B981', // Emerald 500
  },
  {
    id: 'rose',
    name: 'Elegant Rose',
    background: '#FFF1F2',
    primary: '#9F1239', // Rose 800
    secondary: '#4B5563', // Gray 600
    text: '#881337', // Rose 900
    accent: '#F43F5E', // Rose 500
  },
  {
    id: 'gold',
    name: 'Prestige Gold',
    background: '#FAFAF9',
    primary: '#78350F', // Amber 900
    secondary: '#71717A', // Zinc 500
    text: '#451A03', // Amber 950
    accent: '#D97706', // Amber 600
  }
];

export const TEMPLATES: { id: TemplateId; name: string }[] = [
  { id: 'modern', name: 'Modern' },
  { id: 'corporate', name: 'Corporate' },
  { id: 'creative', name: 'Creative' },
  { id: 'minimal-ats', name: 'Minimal ATS' },
  { id: 'two-column', name: 'Two Column' },
  { id: 'elegant', name: 'Elegant' },
  { id: 'developer', name: 'Developer' },
  { id: 'student', name: 'Student' },
  { id: 'executive', name: 'Executive' },
  { id: 'compact', name: 'Compact' },
];

export const INITIAL_DATA = {
  personalInfo: {
    fullName: 'John Doe',
    jobTitle: 'Senior Software Engineer',
    email: 'john.doe@example.com',
    phone: '+1 (555) 000-0000',
    address: 'San Francisco, CA',
    website: 'www.johndoe.dev',
    summary: 'Experienced software engineer with a track record of building scalable web applications and leading cross-functional teams. Passionate about clean code and user-centric design.',
  },
  experience: [
    {
      id: '1',
      company: 'Tech Corp',
      position: 'Senior Engineer',
      location: 'Remote',
      startDate: '2020-01',
      endDate: 'Present',
      current: true,
      description: 'Lead developer for the core platform. Scaled infrastructure to handle 1M+ users.',
    }
  ],
  education: [
    {
      id: '1',
      school: 'University of Technology',
      degree: 'B.S. Computer Science',
      location: 'Boston, MA',
      startDate: '2012-09',
      endDate: '2016-05',
      description: 'Focused on distributed systems and software architecture.',
    }
  ],
  skills: [
    { id: '1', name: 'React', level: 5 },
    { id: '2', name: 'TypeScript', level: 5 },
    { id: '3', name: 'Node.js', level: 4 },
    { id: '4', name: 'AWS', level: 3 },
  ],
  projects: [],
  certifications: [],
  languages: [],
  achievements: [],
  extraActivities: [],
  customSections: [],
};
