import { request } from '../utils/api';
import type { Payment } from '../mocks/payments.mock';

export const getPayments = () => request<Payment[]>('/api/payments');

export const markPaymentPaid = (id: string) =>
  request<Payment>(`/api/payments/${id}/pay`, { method: 'PATCH' });

export const deletePayment = (id: string) =>
  request<void>(`/api/payments/${id}`, { method: 'DELETE' });