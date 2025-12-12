import { Teacher } from './teacher.model';
import { GradeLevel } from './grade-level.model';

export interface Class {
  id?: number;
  name: string;
  code: string;
  gradeLevelId: number;
  gradeLevel?: GradeLevel;
  teacherId?: number;
  teacher?: Teacher;
  createdAt?: string;
  updatedAt?: string;
}

