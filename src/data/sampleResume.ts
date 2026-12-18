import { ResumeData } from '../types/resume';

export const createId = (): string => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
};

export const createEmptyResume = (): ResumeData => ({
  personal: {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    photo: '',
  },
  careerObjective: '',
  education: [
    {
      id: createId(),
      collegeName: '',
      degree: '',
      yearOfPassing: '',
      grade: '',
    },
  ],
  technicalSkills: [],
  softSkills: [],
  projects: [
    {
      id: createId(),
      title: '',
      description: '',
    },
  ],
  experience: [
    {
      id: createId(),
      type: 'Internship',
      role: '',
      company: '',
      duration: '',
      description: '',
    },
  ],
});

export const SAMPLE_RESUME: ResumeData = {
  personal: {
    fullName: 'Ananya Deshmukh',
    email: 'ananya.deshmukh@example.edu',
    phone: '+91 98204 51230',
    address: 'Pune, Maharashtra',
    photo: '/src/assets/images/sample_student_portrait_1797603385229.jpg',
  },
  careerObjective:
    'Motivated Computer Science undergraduate seeking an entry-level Software Developer role to apply strong foundations in web development, data structures, and problem-solving while contributing to reliable user-facing products.',
  education: [
    {
      id: 'edu-1',
      collegeName: 'Pune Institute of Computer Technology',
      degree: 'B.E. in Computer Engineering',
      yearOfPassing: '2026',
      grade: '8.74 CGPA',
    },
    {
      id: 'edu-2',
      collegeName: 'Fergusson Junior College, Pune',
      degree: 'Higher Secondary Certificate (Class XII)',
      yearOfPassing: '2022',
      grade: '91.6%',
    },
  ],
  technicalSkills: [
    'JavaScript',
    'TypeScript',
    'React',
    'HTML & CSS',
    'Python',
    'SQL',
    'Git & GitHub',
  ],
  softSkills: [
    'Team Collaboration',
    'Clear Communication',
    'Time Management',
    'Analytical Thinking',
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Campus Event & Club Portal',
      description:
        'Built a responsive web portal for student clubs to publish event schedules and track registrations. Implemented search filtering, instant bookmarking in browser storage, and mobile-friendly layouts.',
    },
    {
      id: 'proj-2',
      title: 'Study Planner & Attendance Tracker',
      description:
        'Created a student productivity web tool to monitor subject-wise attendance thresholds and weekly assignment deadlines using React and clean visual progress summaries.',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      type: 'Internship',
      role: 'Frontend Web Intern',
      company: 'BlueWave Digital Solutions',
      duration: 'May 2025 – Jul 2025',
      description:
        'Collaborated with a four-member engineering team to build reusable form components, fix responsive layout issues across mobile viewports, and improve page accessibility.',
    },
  ],
};
