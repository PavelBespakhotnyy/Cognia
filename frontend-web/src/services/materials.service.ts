import { request } from '../utils/api';
import type { Material, MaterialUsage } from '../mocks/materials.mock';

export const getMaterials = () => request<Material[]>('/api/materials');

export const uploadMaterial = (formData: FormData) =>
  request<Material>('/api/materials', {
    method: 'POST',
    body: formData,
  });

export const deleteMaterial = (id: string) =>
  request<void>(`/api/materials/${id}`, { method: 'DELETE' });

export const getMaterialUsage = (id: string) =>
  request<MaterialUsage[]>(`/api/materials/${id}/usages`);