export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const PORTFOLIO_PROFILE = {
  name: 'Amanuel Abebaw Mengistu',
  initials: 'AM',
  role: 'Full-Stack Web Developer',
  education: 'Computer Science Student — 3rd Year',
  tagline:
    'Building reliable, type-safe full-stack web applications with React, TypeScript, Node.js, Express.js, and MongoDB.',
  githubUrl: 'https://github.com/zeaman765-design',
  email: 'zeaman765@gmail.com',
  location: 'Adama, Ethiopia',
  // Configurable optional external links (set URLs when ready)
  linkedinUrl: '',
  contactEmailPlaceholder: 'zeaman765@gmail.com',
  locationPlaceholder: 'Adama, Ethiopia',
  linkedinPlaceholder: '[Add LinkedIn URL]',
  aboutParagraphs: [
    'I am Amanuel Abebaw Mengistu, a 3rd year Computer Science student developing professionally as a Full-Stack Web Developer with a focus on the MERN stack and TypeScript.',
    'My current main focus is building a Student Management System — an ongoing full-stack application designed to organize student records, academic workflows, and administrative operations cleanly.',
    'I enjoy turning coursework and practical problems into structured codebases with clear REST APIs, accessible responsive interfaces, and reliable data validation.',
  ],
  highlights: [
    { label: 'Education', value: '3rd Year Computer Science' },
    { label: 'Core Stack', value: 'MERN + TypeScript' },
    { label: 'Active Project', value: 'Student Management System (In Progress)' },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Building responsive, accessible interfaces with modern React and TypeScript.',
    skills: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    description: 'Developing structured REST APIs, schema validation, and database models.',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs'],
  },
  {
    id: 'workflow',
    title: 'Development Tools',
    description: 'Version control and build tooling used in everyday full-stack development.',
    skills: ['Git', 'GitHub', 'Vite', 'VS Code'],
  },
];

