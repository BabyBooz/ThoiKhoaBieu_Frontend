import { Teacher } from './teacher.model';
import { Subject } from './subject.model';

export interface TeacherSubject {
  id?: number;
  teacherId: number;
  teacher?: Teacher;
  subjectId: number;
  subject?: Subject;
  createdAt?: string;
}

