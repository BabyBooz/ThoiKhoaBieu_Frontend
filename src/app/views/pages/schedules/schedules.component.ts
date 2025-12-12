import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ScheduleService, ClassService, SubjectService, TeacherService, SemesterService, PeriodTimeService } from '../../../core/service';
import { Schedule, Class, Subject, Teacher, Semester, PeriodTime } from '../../../core/models';

@Component({
  selector: 'app-schedules',
  templateUrl: './schedules.component.html',
  styleUrls: ['./schedules.component.css']
})
export class SchedulesComponent implements OnInit {
  schedules: Schedule[] = [];
  classes: Class[] = [];
  subjects: Subject[] = [];
  teachers: Teacher[] = [];
  semesters: Semester[] = [];
  periodTimes: PeriodTime[] = [];

  scheduleForm: FormGroup;
  loading = false;
  showModal = false;
  editMode = false;
  selectedSchedule: Schedule | null = null;
  message = '';
  messageType = '';

  // Filter
  selectedClassId: number | null = null;
  selectedSemesterId: number | null = null;
  selectedTeacherId: number | null = null;
  viewMode: 'list' | 'table' = 'table';

  // Days of week
  daysOfWeek = [
    { value: 2, label: 'Thứ 2' },
    { value: 3, label: 'Thứ 3' },
    { value: 4, label: 'Thứ 4' },
    { value: 5, label: 'Thứ 5' },
    { value: 6, label: 'Thứ 6' },
    { value: 7, label: 'Thứ 7' },
    { value: 8, label: 'Chủ nhật' }
  ];

  // Period numbers (1-12)
  periods = Array.from({ length: 12 }, (_, i) => i + 1);

  constructor(
    private scheduleService: ScheduleService,
    private classService: ClassService,
    private subjectService: SubjectService,
    private teacherService: TeacherService,
    private semesterService: SemesterService,
    private periodTimeService: PeriodTimeService,
    private fb: FormBuilder
  ) {
    this.scheduleForm = this.fb.group({
      classId: ['', Validators.required],
      subjectId: ['', Validators.required],
      teacherId: ['', Validators.required],
      semesterId: ['', Validators.required],
      dayOfWeek: ['', Validators.required],
      periodNumber: ['', Validators.required],
      room: ['']
    });
  }

  ngOnInit(): void {
    this.loadClasses();
    this.loadSubjects();
    this.loadTeachers();
    this.loadSemesters();
    this.loadPeriodTimes();
    this.loadSchedules();
  }

  loadSchedules(): void {
    this.loading = true;
    if (this.selectedClassId && this.selectedSemesterId) {
      this.scheduleService.getByClassIdAndSemesterId(this.selectedClassId, this.selectedSemesterId).subscribe(
        res => this.handleScheduleResponse(res),
        error => this.handleError()
      );
    } else if (this.selectedTeacherId && this.selectedSemesterId) {
      this.scheduleService.getByTeacherIdAndSemesterId(this.selectedTeacherId, this.selectedSemesterId).subscribe(
        res => this.handleScheduleResponse(res),
        error => this.handleError()
      );
    } else if (this.selectedClassId) {
      this.scheduleService.getByClassId(this.selectedClassId).subscribe(
        res => this.handleScheduleResponse(res),
        error => this.handleError()
      );
    } else if (this.selectedTeacherId) {
      this.scheduleService.getByTeacherId(this.selectedTeacherId).subscribe(
        res => this.handleScheduleResponse(res),
        error => this.handleError()
      );
    } else if (this.selectedSemesterId) {
      this.scheduleService.getBySemesterId(this.selectedSemesterId).subscribe(
        res => this.handleScheduleResponse(res),
        error => this.handleError()
      );
    } else {
      this.scheduleService.getAll().subscribe(
        res => this.handleScheduleResponse(res),
        error => this.handleError()
      );
    }
  }

  handleScheduleResponse(res: any): void {
    if (res.code === 1000 && res.result) {
      this.schedules = res.result;
    }
    this.loading = false;
  }

  handleError(): void {
    this.showMessage('Lỗi khi tải dữ liệu', 'danger');
    this.loading = false;
  }

  loadClasses(): void {
    this.classService.getAll().subscribe(res => {
      if (res.code === 1000 && res.result) {
        this.classes = res.result;
      }
    });
  }

  loadSubjects(): void {
    this.subjectService.getAll().subscribe(res => {
      if (res.code === 1000 && res.result) {
        this.subjects = res.result;
      }
    });
  }

  loadTeachers(): void {
    this.teacherService.getAll().subscribe(res => {
      if (res.code === 1000 && res.result) {
        this.teachers = res.result;
      }
    });
  }

  loadSemesters(): void {
    this.semesterService.getAll().subscribe(res => {
      if (res.code === 1000 && res.result) {
        this.semesters = res.result;
      }
    });
  }

  loadPeriodTimes(): void {
    this.periodTimeService.getAll().subscribe(res => {
      if (res.code === 1000 && res.result) {
        this.periodTimes = res.result;
      }
    });
  }

  onFilterChange(): void {
    this.loadSchedules();
  }

  getScheduleAt(dayOfWeek: number, periodNumber: number): Schedule | null {
    // Tìm periodTimeId từ periodNumber
    const periodTime = this.periodTimes.find(p => p.periodNumber === periodNumber);
    if (!periodTime) return null;

    return this.schedules.find(s =>
      s.dayOfWeek === dayOfWeek &&
      (s.periodTimeId === periodTime.id || s.periodNumber === periodNumber)
    ) || null;
  }

  openModal(schedule?: Schedule, dayOfWeek?: number, periodNumber?: number): void {
    this.showModal = true;
    if (schedule) {
      this.editMode = true;
      this.selectedSchedule = schedule;
      // Tìm periodNumber từ periodTimeId
      const periodTime = this.periodTimes.find(p => p.id === schedule.periodTimeId);
      this.scheduleForm.patchValue({
        classId: schedule.classId,
        subjectId: schedule.subjectId,
        teacherId: schedule.teacherId,
        semesterId: schedule.semesterId,
        dayOfWeek: schedule.dayOfWeek,
        periodNumber: periodTime ? periodTime.periodNumber : schedule.periodNumber,
        room: schedule.room
      });
    } else {
      this.editMode = false;
      this.selectedSchedule = null;
      this.scheduleForm.reset();
      if (dayOfWeek && periodNumber) {
        this.scheduleForm.patchValue({
          dayOfWeek,
          periodNumber,
          classId: this.selectedClassId,
          semesterId: this.selectedSemesterId
        });
      }
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.scheduleForm.reset();
  }

  onSubmit(): void {
    if (this.scheduleForm.invalid) { return; }

    const formValue = this.scheduleForm.value;

    // Tìm periodTimeId từ periodNumber
    const periodTime = this.periodTimes.find(p => p.periodNumber === Number(formValue.periodNumber));
    if (!periodTime || !periodTime.id) {
      this.showMessage('Không tìm thấy tiết học tương ứng', 'danger');
      return;
    }

    const scheduleData: Schedule = {
      classId: formValue.classId,
      subjectId: formValue.subjectId,
      teacherId: formValue.teacherId,
      semesterId: formValue.semesterId,
      dayOfWeek: formValue.dayOfWeek,
      periodTimeId: periodTime.id,
      room: formValue.room
    };

    if (this.editMode && this.selectedSchedule?.id) {
      this.scheduleService.update(this.selectedSchedule.id, scheduleData).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Cập nhật lịch học thành công', 'success');
            this.loadSchedules();
            this.closeModal();
          } else {
            this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
          }
        },
        error => this.showMessage('Lỗi khi cập nhật', 'danger')
      );
    } else {
      this.scheduleService.create(scheduleData).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Thêm lịch học thành công', 'success');
            this.loadSchedules();
            this.closeModal();
          } else {
            this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
          }
        },
        error => this.showMessage('Lỗi khi thêm mới', 'danger')
      );
    }
  }

  deleteSchedule(schedule: Schedule): void {
    if (confirm('Bạn có chắc muốn xóa lịch học này?')) {
      this.scheduleService.delete(schedule.id).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Xóa lịch học thành công', 'success');
            this.loadSchedules();
          } else {
            this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
          }
        },
        error => this.showMessage('Lỗi khi xóa', 'danger')
      );
    }
  }

  getClassName(classId: number): string {
    const cls = this.classes.find(c => c.id === classId);
    return cls ? cls.name : '';
  }

  getSubjectName(subjectId: number): string {
    const subject = this.subjects.find(s => s.id === subjectId);
    return subject ? subject.name : '';
  }

  getTeacherName(teacherId: number): string {
    const teacher = this.teachers.find(t => t.id === teacherId);
    return teacher ? teacher.name : '';
  }

  getDayLabel(dayOfWeek: number): string {
    const day = this.daysOfWeek.find(d => d.value === dayOfWeek);
    return day ? day.label : '';
  }

  getPeriodTime(periodNumber: number): PeriodTime | null {
    return this.periodTimes.find(p => p.periodNumber === periodNumber) || null;
  }

  showMessage(msg: string, type: string): void {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => {
      this.message = '';
    }, 3000);
  }
}

