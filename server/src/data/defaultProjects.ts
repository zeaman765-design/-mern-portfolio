import { IProject } from '../models/Project';

export const DEFAULT_PROJECTS: IProject[] = [
  {
    title: 'Student Management System',
    slug: 'student-management-system',
    summary:
      'A full-stack academic and student administration platform currently under active development.',
    description:
      'An ongoing full-stack web application built to organize student records, academic workflows, and administrative operations. Being developed with a React frontend and a Node.js, Express, and MongoDB backend.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'TypeScript'],
    imageUrl: '',
    githubUrl: 'https://github.com/zeaman765-design',
    liveUrl: '',
    status: 'In Progress',
    isFeatured: true,
    order: 1,
  },
];

