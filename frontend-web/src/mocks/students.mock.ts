export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  gradeLevel: string;
  schoolName: string;
  phone?: string;
  parentName?: string;
  paymentStatus: 'PAID' | 'PENDING';
}

export const mockStudents: Student[] = [
  {
    id: '1',
    firstName: 'Lucía',
    lastName: 'Gómez',
    gradeLevel: '3 ESO',
    schoolName: 'Colegio Norte',
    phone: '+34600000001',
    parentName: 'Roberto Gómez',
    paymentStatus: 'PAID',
  },
  {
    id: '2',
    firstName: 'Carlos',
    lastName: 'Ruiz',
    gradeLevel: '4 ESO',
    schoolName: 'IES Centro',
    phone: '+34600000002',
    parentName: 'María Ruiz',
    paymentStatus: 'PENDING',
  },
  {
    id: '3',
    firstName: 'Ana',
    lastName: 'Pérez',
    gradeLevel: '2 Bachillerato',
    schoolName: 'Colegio Sur',
    paymentStatus: 'PAID',
  },
];