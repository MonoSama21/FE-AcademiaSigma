export interface Course {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  duration: string;
  schedule: string;
  modality: 'presencial' | 'virtual' | 'hibrido';
  price: number;
  image: string;
  features: string[];
  startDate: string;
  availableSlots: number;
  level: 'basico' | 'intermedio' | 'avanzado' | 'intensivo';
}

export interface Teacher {
  id: string;
  name: string;
  title: string;
  specialty: string;
  bio: string;
  image: string;
  experience: string;
  achievements: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  university: string;
  career: string;
  year: number;
  message: string;
  image: string;
  rating: number;
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface EnrollmentForm extends ContactForm {
  courseId: string;
  preferredSchedule: string;
  hasStudiedBefore: boolean;
}

export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
  title: string;
  description: string;
  category: 'instalaciones' | 'clases' | 'eventos' | 'logros';
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Stats {
  yearsOfExperience: number;
  studentsEnrolled: number;
  successRate: number;
  universities: number;
}
