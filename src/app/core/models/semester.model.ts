import { Year } from './year.model';

export interface Semester {
  id?: number;
  yearId: number;
  year?: Year;
  yearName?: string;
  name: string;
  semesterNumber: number; // 1, 2, hoặc 3
  semesterCurrent: number; // 1=hiện tại, 0=không
  startDate: string;
  endDate: string;
  createdAt?: string;
  updatedAt?: string;
}

