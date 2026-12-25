export type MaterialType = 'PDF' | 'DOC' | 'PPT';

export interface MaterialUsage {
  lessonId: string;
  date: string;
  studentName: string;
  topic: string;
}

export interface Material {
  id: string;
  name: string;
  type: MaterialType;
  uploadedAt: string;
  usages: MaterialUsage[];
}

export const mockMaterials: Material[] = [
  {
    id: 'm1',
    name: 'Fractions Review Worksheet',
    type: 'PDF',
    uploadedAt: '2026-12-01',
    usages: [
      { lessonId: '1', date: '2026-12-22', studentName: 'Lucía Gómez', topic: 'Fractions review' },
    ],
  },
  {
    id: 'm2',
    name: 'Newton Laws Summary',
    type: 'PDF',
    uploadedAt: '2026-12-10',
    usages: [
      { lessonId: '2', date: '2026-12-22', studentName: 'Carlos Ruiz', topic: 'Newton laws' },
    ],
  },
  {
    id: 'm3',
    name: 'Organic Chemistry Diagram',
    type: 'PPT',
    uploadedAt: '2026-12-15',
    usages: [],
  },
];