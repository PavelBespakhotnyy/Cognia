import { request } from '../utils/api';
import type { Lesson, LessonStatus } from '../mocks/lessons.mock';

export interface CreateLessonRequest {
  studentId: string;
  subject: string;
  date: string;
  time: string;
  price: number;
  topic?: string;
  description?: string;
  objectives?: string;
  homework?: string;
  materialIds?: string[];
}

export const getLessons = () => request<Lesson[]>('/api/lessons');

export const createLesson = (data: CreateLessonRequest) =>
  request<Lesson>('/api/lessons', { method: 'POST', body: JSON.stringify(data) });

export const updateLessonStatus = (id: string, status: LessonStatus) =>
  request<Lesson>(`/api/lessons/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });

export const deleteLesson = (id: string) =>
  request<void>(`/api/lessons/${id}`, { method: 'DELETE' });
