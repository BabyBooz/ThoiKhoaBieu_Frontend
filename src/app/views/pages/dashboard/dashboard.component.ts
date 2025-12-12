import { Component, OnInit } from '@angular/core';
import {
  ScheduleService,
  TeacherService,
  StudentService,
  SubjectService,
  ClassService,
  PeriodTimeService
} from '../../../core/service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  stats = {
    schedules: 0,
    teachers: 0,
    students: 0,
    subjects: 0,
    classes: 0,
    periodTimes: 0
  };

  loading = true;

  constructor(
    private scheduleService: ScheduleService,
    private teacherService: TeacherService,
    private studentService: StudentService,
    private subjectService: SubjectService,
    private classService: ClassService,
    private periodTimeService: PeriodTimeService
  ) { }

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.loading = true;

    // Load all statistics
    this.scheduleService.getAll().subscribe(res => {
      if (res.code === 1000 && res.result) {
        this.stats.schedules = res.result.length;
      }
    });

    this.teacherService.getAll().subscribe(res => {
      if (res.code === 1000 && res.result) {
        this.stats.teachers = res.result.length;
      }
    });

    this.studentService.getAll().subscribe(res => {
      if (res.code === 1000 && res.result) {
        this.stats.students = res.result.length;
      }
    });

    this.subjectService.getAll().subscribe(res => {
      if (res.code === 1000 && res.result) {
        this.stats.subjects = res.result.length;
      }
    });

    this.classService.getAll().subscribe(res => {
      if (res.code === 1000 && res.result) {
        this.stats.classes = res.result.length;
      }
    });

    this.periodTimeService.getAll().subscribe(res => {
      if (res.code === 1000 && res.result) {
        this.stats.periodTimes = res.result.length;
      }
      this.loading = false;
    });
  }

}
