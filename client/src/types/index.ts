export type Theme = 'dark' | 'light';

export type ToastVariant = 'success' | 'error' | 'info' | 'warning';

export interface ToastItem {
  id: string;
  title?: string;
  message: string;
  variant: ToastVariant;
  duration?: number;
}

export type ProjectStatus = 'In Progress' | 'Completed' | 'Planned';

export interface Project {
  _id?: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  technologies: string[];
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  status: ProjectStatus;
  isFeatured: boolean;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationFieldError {
  field: string;
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  source?: 'database' | 'fallback';
  count?: number;
  data?: T;
  errors?: ValidationFieldError[];
}

export interface HealthResponse {
  success: boolean;
  status: string;
  uptime: number;
  timestamp: string;
  environment: string;
  services: {
    database: 'connected' | 'disconnected' | 'not_configured';
    mailerConfigured: boolean;
  };
}

export interface ContactSubmitData {
  id?: string;
  savedToDatabase: boolean;
  emailSent: boolean;
}
