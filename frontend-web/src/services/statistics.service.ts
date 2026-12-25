import { request } from '../utils/api';

export interface StatisticsData {
  monthlyIncome: { month: string; income: number }[];
  lessonsStatus: { month: string; completed: number; cancelled: number }[];
  topStudents: { name: string; lessons: number }[];
  homeworkStatus: { name: string; value: number }[];
  avgGradeBySubject: { subject: string; grade: number }[];
  attendanceData: { name: string; value: number }[];
}

export const getStatistics = () => request<StatisticsData>('/api/statistics');