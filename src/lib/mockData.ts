import { Turma, Student, Enrollment, Material } from './types';

export const INITIAL_MATERIALS: Material[] = [
  {
    id: 'mat-1',
    title: 'Apostila Fundamentos da Fé - Aula 1',
    description: 'Guia de estudo da Aula 1: Salvação e Arrependimento.',
    type: 'PDF',
    url: '#',
    lessonNumber: 1,
  },
  {
    id: 'mat-2',
    title: 'Apostila Fundamentos da Fé - Aula 2',
    description: 'Guia de estudo da Aula 2: Fé e Graça.',
    type: 'PDF',
    url: '#',
    lessonNumber: 2,
  },
  {
    id: 'mat-3',
    title: 'Apostila Fundamentos da Fé - Aula 3',
    description: 'Guia de estudo da Aula 3: O Batismo nas Águas.',
    type: 'PDF',
    url: '#',
    lessonNumber: 3,
  },
  {
    id: 'mat-4',
    title: 'Apostila Fundamentos da Fé - Aula 4',
    description: 'Guia de estudo da Aula 4: Vida na Igreja e Vida de Oração.',
    type: 'PDF',
    url: '#',
    lessonNumber: 4,
  },
  {
    id: 'mat-5',
    title: 'Slides - Toda Escritura: Carta aos Romanos',
    description: 'Apresentação completa em PDF do semestre atual de Toda Escritura.',
    type: 'SLIDES',
    url: '#',
  },
];

export const INITIAL_TURMAS: Turma[] = [
  {
    id: 'turma-fundamentos-2026-1',
    courseId: 'course-fundamentos',
    courseName: 'Fundamentos da Fé (Batismo)',
    modality: 'FUNDAMENTOS',
    themeTitle: 'Turma de Batismo - 1º Semestre 2026',
    scheduleInfo: 'Domingos das 16:30 às 18:30',
    whatsappGroupUrl: 'https://chat.whatsapp.com/IBZSFundamentosExemplo',
    totalLessons: 4,
    startDate: '2026-03-01',
    teacherName: 'Pr. Lucas & Pra. Ana',
    status: 'ABERTA',
    lessons: [
      { id: 'l1', turmaId: 'turma-fundamentos-2026-1', lessonNumber: 1, title: 'Aula 1: Arrependimento e Salvação', date: '01/03/2026', materials: [INITIAL_MATERIALS[0]] },
      { id: 'l2', turmaId: 'turma-fundamentos-2026-1', lessonNumber: 2, title: 'Aula 2: Fé e Graça de Deus', date: '08/03/2026', materials: [INITIAL_MATERIALS[1]] },
      { id: 'l3', turmaId: 'turma-fundamentos-2026-1', lessonNumber: 3, title: 'Aula 3: Significado do Batismo nas Águas', date: '15/03/2026', materials: [INITIAL_MATERIALS[2]] },
      { id: 'l4', turmaId: 'turma-fundamentos-2026-1', lessonNumber: 4, title: 'Aula 4: Comunhão e Oração', date: '22/03/2026', materials: [INITIAL_MATERIALS[3]] },
    ],
  },
  {
    id: 'turma-escritura-2026-1',
    courseId: 'course-escritura',
    courseName: 'Toda Escritura',
    modality: 'TODA_ESCRITURA',
    themeTitle: 'Teologia Prática: Vivendo o Evangelho',
    scheduleInfo: 'Quartas-feiras às 19:30',
    whatsappGroupUrl: 'https://chat.whatsapp.com/IBZSTodaEscrituraExemplo',
    totalLessons: 7,
    startDate: '2026-03-04',
    teacherName: 'Ev. Marcos & Pra. Carla',
    status: 'ABERTA',
    lessons: [
      { id: 'le1', turmaId: 'turma-escritura-2026-1', lessonNumber: 1, title: 'Aula 1: A Inerrância da Bíblia', date: '04/03/2026', materials: [INITIAL_MATERIALS[4]] },
      { id: 'le2', turmaId: 'turma-escritura-2026-1', lessonNumber: 2, title: 'Aula 2: O Caráter de Deus', date: '11/03/2026', materials: [] },
      { id: 'le3', turmaId: 'turma-escritura-2026-1', lessonNumber: 3, title: 'Aula 3: A Pessoa de Jesus Cristo', date: '18/03/2026', materials: [] },
      { id: 'le4', turmaId: 'turma-escritura-2026-1', lessonNumber: 4, title: 'Aula 4: A Obra do Espírito Santo', date: '25/03/2026', materials: [] },
      { id: 'le5', turmaId: 'turma-escritura-2026-1', lessonNumber: 5, title: 'Aula 5: A Igreja e o Reino', date: '01/04/2026', materials: [] },
      { id: 'le6', turmaId: 'turma-escritura-2026-1', lessonNumber: 6, title: 'Aula 6: Ética Cristã no Dia a Dia', date: '08/04/2026', materials: [] },
      { id: 'le7', turmaId: 'turma-escritura-2026-1', lessonNumber: 7, title: 'Aula 7: A Esperança da Segunda Vinda', date: '15/04/2026', materials: [] },
    ],
  },
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'st-1',
    fullName: 'Maria da Silva',
    phone: '81999887766',
    birthDate: '1965-04-12',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'st-2',
    fullName: 'João Gabriel (Infantil)',
    phone: '81988776655',
    birthDate: '2014-08-20',
    createdAt: '2026-02-01T10:00:00Z',
  },
  {
    id: 'st-3',
    fullName: 'Carlos Andrade (Inscrição Antiga)',
    phone: '81977665544',
    birthDate: '1985-11-05',
    createdAt: '2024-05-10T10:00:00Z',
  },
];

export const INITIAL_ENROLLMENTS: Enrollment[] = [
  {
    id: 'enr-1',
    studentId: 'st-1',
    studentName: 'Maria da Silva',
    studentPhone: '81999887766',
    turmaId: 'turma-fundamentos-2026-1',
    enrolledAt: new Date().toISOString(),
    status: 'ATIVO',
    completedLessons: [1, 2],
    attendances: [
      { lessonNumber: 1, present: true, markedAt: '2026-03-01T17:00:00Z' },
      { lessonNumber: 2, present: true, markedAt: '2026-03-08T17:00:00Z' },
      { lessonNumber: 3, present: false, markedAt: '2026-03-15T17:00:00Z' },
    ],
  },
  {
    id: 'enr-2',
    studentId: 'st-2',
    studentName: 'João Gabriel (Infantil)',
    studentPhone: '81988776655',
    turmaId: 'turma-escritura-2026-1',
    enrolledAt: new Date().toISOString(),
    status: 'ATIVO',
    completedLessons: [1],
    attendances: [
      { lessonNumber: 1, present: true, markedAt: '2026-03-04T20:00:00Z' },
    ],
  },
  {
    id: 'enr-3',
    studentId: 'st-3',
    studentName: 'Carlos Andrade (Inscrição Antiga)',
    studentPhone: '81977665544',
    turmaId: 'turma-fundamentos-2026-1',
    enrolledAt: '2024-06-01T10:00:00Z',
    status: 'EXPIRADO_1_ANO',
    completedLessons: [],
    attendances: [],
  },
];

// Helper functions for local state management (SSR-safe)

const STORAGE_TURMAS_KEY = 'ibzs_ensino_turmas_v1';
const STORAGE_ENROLLMENTS_KEY = 'ibzs_ensino_enrollments_v1';
const STORAGE_MATERIALS_KEY = 'ibzs_ensino_materials_v1';
const STORAGE_CURRENT_STUDENT = 'ibzs_ensino_current_student_v1';

function safeParse<T>(val: string | null, fallback: T): T {
  if (!val || val === 'undefined' || val === 'null' || val.trim() === '') return fallback;
  try {
    return JSON.parse(val);
  } catch (e) {
    return fallback;
  }
}

export function getStoredMaterials(): Material[] {
  if (typeof window === 'undefined') return INITIAL_MATERIALS;
  const stored = localStorage.getItem(STORAGE_MATERIALS_KEY);
  return safeParse(stored, INITIAL_MATERIALS);
}

export function saveMaterials(materials: Material[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_MATERIALS_KEY, JSON.stringify(materials));
  }
}

export function getStoredTurmas(): Turma[] {
  if (typeof window === 'undefined') return INITIAL_TURMAS;
  const stored = localStorage.getItem(STORAGE_TURMAS_KEY);
  return safeParse(stored, INITIAL_TURMAS);
}

export function saveTurmas(turmas: Turma[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_TURMAS_KEY, JSON.stringify(turmas));
  }
}

export function getStoredEnrollments(): Enrollment[] {
  if (typeof window === 'undefined') return INITIAL_ENROLLMENTS;
  const stored = localStorage.getItem(STORAGE_ENROLLMENTS_KEY);
  const list = safeParse(stored, INITIAL_ENROLLMENTS);
  return checkAndApply1YearExpirations(list);
}

export function saveEnrollments(enrollments: Enrollment[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_ENROLLMENTS_KEY, JSON.stringify(enrollments));
  }
}

// 1-Year Expiration Business Logic
export function checkAndApply1YearExpirations(enrollments: Enrollment[]): Enrollment[] {
  const oneYearAgoMs = 365 * 24 * 60 * 60 * 1000;
  const now = Date.now();

  let modified = false;
  const updated = enrollments.map((enr) => {
    if (enr.status === 'ATIVO') {
      const enrolledTime = new Date(enr.enrolledAt).getTime();
      if (now - enrolledTime > oneYearAgoMs) {
        modified = true;
        return {
          ...enr,
          status: 'EXPIRADO_1_ANO' as const,
          completedLessons: [],
        };
      }
    }
    return enr;
  });

  if (modified && typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_ENROLLMENTS_KEY, JSON.stringify(updated));
  }
  return updated;
}

export function getCurrentStudent(): Student | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem(STORAGE_CURRENT_STUDENT);
  return safeParse<Student | null>(stored, null);
}

export function setCurrentStudent(student: Student | null) {
  if (typeof window !== 'undefined') {
    if (student) {
      localStorage.setItem(STORAGE_CURRENT_STUDENT, JSON.stringify(student));
    } else {
      localStorage.removeItem(STORAGE_CURRENT_STUDENT);
    }
  }
}
