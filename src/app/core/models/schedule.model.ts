import { Class } from './class.model';
import { Subject } from './subject.model';
import { Teacher } from './teacher.model';
import { Semester } from './semester.model';
import { PeriodTime } from './period-time.model';

export interface Schedule {
  id?: number;
  classId: number;
  class?: Class;
  subjectId: number;
  subject?: Subject;
  teacherId: number;
  teacher?: Teacher;
  semesterId: number;
  semester?: Semester;
  dayOfWeek: number; // 2=T2, 3=T3, 4=T4, 5=T5, 6=T6, 7=T7
  periodTimeId: number;
  periodTime?: PeriodTime;
  periodNumber?: number;
  room: number;
  createdAt?: string;
  updatedAt?: string;
}

