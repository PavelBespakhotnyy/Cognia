import { request } from '../utils/api';
import type { Student } from '../mocks/students.mock';

export interface CreateStudentRequest {
  firstName: string;
  lastName: string;
  gradeLevel: string;
  schoolName: string;
  phone?: string;
  parentId?: string;
}

export const getStudents = () => request<Student[]>('/api/students');

export const getStudentById = (id: string) => request<Student>(`/api/students/${id}`);

export const createStudent = (data: CreateStudentRequest) =>
  request<Student>('/api/students', { method: 'POST', body: JSON.stringify(data) });

export const updateStudent = (id: string, data: Partial<CreateStudentRequest>) =>
  request<Student>(`/api/students/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });

export const deleteStudent = (id: string) =>
  request<void>(`/api/students/${id}`, { method: 'DELETE' });
