import { Student } from './student.model';
import { Class } from './class.model';
import { Semester } from './semester.model';

export interface StudentSemesterClass {
  id?: number;
  studentId: number;
  student?: Student;
  classId: number;
  class?: Class;
  semesterId: number;
  semester?: Semester;
}

// Keep old interface for backward compatibility
export type StudentClass = StudentSemesterClass;


