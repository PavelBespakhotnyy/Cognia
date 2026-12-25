import { request } from '../utils/api';
import type { Parent } from '../mocks/parents.mock';

export interface CreateParentRequest {
  firstName: string;
  lastName: string;
  phone: string;
  preferredPaymentMethod: 'TRANSFER' | 'CARD';
}

export const getParents = () => request<Parent[]>('/api/parents');

export const createParent = (data: CreateParentRequest) =>
  request<Parent>('/api/parents', { method: 'POST', body: JSON.stringify(data) });