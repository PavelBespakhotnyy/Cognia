export type LessonStatus = 'scheduled' | 'completed' | 'cancelled';

export interface Lesson {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  date: string;
  time: string;
  price: number;
  status: LessonStatus;
  topic?: string;
  description?: string;
  objectives?: string;
  homework?: string;
  materialIds?: string[];
}

export const mockLessons: Lesson[] = [
  {
    id: '1',
    studentId: '1',
    studentName: 'Lucía Gómez',
    subject: 'Math',
    date: '2026-12-22',
    time: '16:00',
    price: 25,
    status: 'completed',
    topic: 'Fractions review',
    description: 'Reviewed exercises on fractions.',
    objectives: 'Understand addition of fractions',
    homework: 'Exercises 1–5 from worksheet',
    materialIds: ['m1'],
  },
  {
    id: '2',
    studentId: '2',
    studentName: 'Carlos Ruiz',
    subject: 'Physics',
    date: '2026-12-22',
    time: '18:00',
    price: 30,
    status: 'scheduled',
    topic: 'Newton laws',
    materialIds: ['m2'],
  },
  {
    id: '3',
    studentId: '3',
    studentName: 'Ana Pérez',
    subject: 'Chemistry',
    date: '2026-12-23',
    time: '20:00',
    price: 30,
    status: 'cancelled',
    topic: 'Organic chemistry',
  },
];