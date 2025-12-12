import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TeacherSubjectService, TeacherService, SubjectService } from '../../../core/service';
import { TeacherSubject, Teacher, Subject } from '../../../core/models';

@Component({
  selector: 'app-teacher-subjects',
  templateUrl: './teacher-subjects.component.html',
  styleUrls: ['./teacher-subjects.component.css']
})
export class TeacherSubjectsComponent implements OnInit {
  teacherSubjects: TeacherSubject[] = [];
  teachers: Teacher[] = [];
  subjects: Subject[] = [];
  teacherSubjectForm: FormGroup;
  loading = false;
  showModal = false;
  message = '';
  messageType = '';

  // Filter
  selectedTeacherId: number | null = null;
  selectedSubjectId: number | null = null;

  constructor(
    private teacherSubjectService: TeacherSubjectService,
    private teacherService: TeacherService,
    private subjectService: SubjectService,
    private fb: FormBuilder
  ) {
    this.teacherSubjectForm = this.fb.group({
      teacherId: ['', Validators.required],
      subjectId: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadTeachers();
    this.loadSubjects();
    this.loadTeacherSubjects();
  }

  loadTeacherSubjects(): void {
    this.loading = true;
    if (this.selectedTeacherId) {
      this.teacherSubjectService.getById(this.selectedTeacherId).subscribe(
        res => this.handleResponse(res),
        error => this.handleError()
      );
    } else if (this.selectedSubjectId) {
      this.teacherSubjectService.getById(this.selectedSubjectId).subscribe(
        res => this.handleResponse(res),
        error => this.handleError()
      );
    } else {
      this.teacherSubjectService.getAll().subscribe(
        res => this.handleResponse(res),
        error => this.handleError()
      );
    }
  }

  handleResponse(res: any): void {
    if (res.code === 1000 && res.result) {
      this.teacherSubjects = res.result;
    }
    this.loading = false;
  }

  handleError(): void {
    this.showMessage('Lỗi khi tải dữ liệu', 'danger');
    this.loading = false;
  }

  loadTeachers(): void {
    this.teacherService.getAll().subscribe(res => {
      if (res.code === 1000 && res.result) {
        this.teachers = res.result;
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

  onFilterChange(): void {
    this.loadTeacherSubjects();
  }

  openModal(): void {
    this.showModal = true;
    this.teacherSubjectForm.reset();
  }

  closeModal(): void {
    this.showModal = false;
    this.teacherSubjectForm.reset();
  }

  onSubmit(): void {
    if (this.teacherSubjectForm.invalid) return;

    const data: TeacherSubject = this.teacherSubjectForm.value;

    this.teacherSubjectService.create(data).subscribe(
      res => {
        if (res.code === 1000) {
          this.showMessage('Gán môn học thành công', 'success');
          this.loadTeacherSubjects();
          this.closeModal();
        } else {
          this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
        }
      },
      error => this.showMessage('Lỗi khi thêm mới', 'danger')
    );
  }

  deleteTeacherSubject(ts: TeacherSubject): void {
    if (confirm('Bạn có chắc muốn xóa phân công này?')) {
      this.teacherSubjectService.delete(ts.id!).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Xóa thành công', 'success');
            this.loadTeacherSubjects();
          } else {
            this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
          }
        },
        error => this.showMessage('Lỗi khi xóa', 'danger')
      );
    }
  }

  getTeacherName(teacherId: number): string {
    const teacher = this.teachers.find(t => t.id === teacherId);
    return teacher ? teacher.name : '';
  }

  getSubjectName(subjectId: number): string {
    const subject = this.subjects.find(s => s.id === subjectId);
    return subject ? subject.name : '';
  }

  showMessage(msg: string, type: string): void {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => {
      this.message = '';
    }, 3000);
  }
}

