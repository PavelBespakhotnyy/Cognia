import { request } from '../utils/api';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    role: 'TUTOR' | 'STUDENT' | 'PARENT';
    firstName: string;
    lastName: string;
  };
}

export interface RegisterTutorRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
}

export interface RegisterStudentRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  gradeLevel: string;
  schoolName: string;
}

export interface RegisterParentRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  preferredPaymentMethod: 'TRANSFER' | 'CARD';
}

export const login = (data: LoginRequest) =>
  request<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const registerTutor = (data: RegisterTutorRequest) =>
  request<void>('/api/auth/register/tutor', {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const registerStudent = (data: RegisterStudentRequest) =>
  request<void>('/api/auth/register/student', {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const registerParent = (data: RegisterParentRequest) =>
  request<void>('/api/auth/register/parent', {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const logout = () => request<void>('/api/auth/logout', { method: 'POST' });

export const getCurrentUser = () => request<AuthResponse['user']>('/api/auth/me');

export const updateProfile = (data: Partial<AuthResponse['user']>) =>
  request<AuthResponse['user']>('/api/auth/profile', {
    method: 'PATCH',
    body: JSON.stringify(data),
  });