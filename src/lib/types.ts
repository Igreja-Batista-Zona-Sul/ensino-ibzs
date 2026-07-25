export type Modality = 'FUNDAMENTOS' | 'TODA_ESCRITURA';

export interface Course {
  id: string;
  name: string;
  modality: Modality;
  defaultLessonsCount: number; // 4 for Fundamentos, 6-8 for Toda Escritura
  scheduleText: string; // e.g. "Domingos das 16:30 às 18:30" or "Quartas-feiras às 19:30"
}

export interface Material {
  id: string;
  title: string;
  description: string;
  type: 'PDF' | 'SLIDES' | 'AUDIO' | 'LINK';
  url: string;
  lessonNumber?: number;
}

export interface Lesson {
  id: string;
  turmaId: string;
  lessonNumber: number;
  title: string;
  date: string;
  materials: Material[];
}

export interface Turma {
  id: string;
  courseId: string;
  courseName: string;
  modality: Modality;
  themeTitle: string; // e.g. "Fundamentos da Fé 2026.1" or "Panorama do Antigo Testamento"
  scheduleInfo: string; // "Domingo 16:30" or "Quarta 19:30"
  whatsappGroupUrl: string;
  totalLessons: number;
  startDate: string;
  teacherName: string;
  status: 'ABERTA' | 'EM_ANDAMENTO' | 'CONCLUIDA';
  lessons: Lesson[];
}

export interface Student {
  id: string;
  fullName: string;
  phone: string; // Used as primary ID for simple login
  birthDate?: string;
  createdAt: string;
}

export interface AttendanceRecord {
  lessonNumber: number;
  present: boolean;
  markedAt: string;
}

export interface Enrollment {
  id: string;
  studentId: string;
  studentName: string;
  studentPhone: string;
  turmaId: string;
  enrolledAt: string; // ISO String timestamp
  status: 'ATIVO' | 'CONCLUIDO' | 'EXPIRADO_1_ANO' | 'RESETADO';
  completedLessons: number[]; // Array of lesson numbers completed, e.g. [1, 2]
  attendances: AttendanceRecord[];
}
