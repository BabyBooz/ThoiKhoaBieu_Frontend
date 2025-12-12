import { Semester } from './semester.model';
import { Class } from './class.model';

export interface SemesterClass {
  id?: number;
  semesterId: number;
  semester?: Semester;
  classId: number;
  class?: Class;
  createdAt?: string;
}

