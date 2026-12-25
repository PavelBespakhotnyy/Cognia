export type PaymentStatus = 'PAID' | 'PENDING';

export interface Payment {
  id: string;
  lessonId: string;
  studentName: string;
  amount: number;
  date: string;
  status: PaymentStatus;
}

export const mockPayments: Payment[] = [
  { id: 'p1', lessonId: '1', studentName: 'Lucía Gómez', amount: 25, date: '2026-12-22', status: 'PAID' },
  { id: 'p2', lessonId: '2', studentName: 'Carlos Ruiz', amount: 30, date: '2026-12-22', status: 'PENDING' },
  { id: 'p3', lessonId: '3', studentName: 'Ana Pérez', amount: 30, date: '2026-12-23', status: 'PENDING' },
  { id: 'p4', lessonId: '4', studentName: 'Lucía Gómez', amount: 25, date: '2026-12-15', status: 'PAID' },
  { id: 'p5', lessonId: '5', studentName: 'Carlos Ruiz', amount: 30, date: '2026-12-10', status: 'PAID' },
];