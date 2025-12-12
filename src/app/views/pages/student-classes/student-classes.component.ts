import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentClassService, StudentService, ClassService } from '../../../core/service';
import { StudentClass, Student, Class } from '../../../core/models';

@Component({
  selector: 'app-student-classes',
  templateUrl: './student-classes.component.html',
  styleUrls: ['./student-classes.component.css']
})
export class StudentClassesComponent implements OnInit {
  studentClasses: StudentClass[] = [];
  students: Student[] = [];
  classes: Class[] = [];
  studentClassForm: FormGroup;
  loading = false;
  showModal = false;
  message = '';
  messageType = '';

  // Filter
  selectedStudentId: number | null = null;
  selectedClassId: number | null = null;

  constructor(
    private studentClassService: StudentClassService,
    private studentService: StudentService,
    private classService: ClassService,
    private fb: FormBuilder
  ) {
    this.studentClassForm = this.fb.group({
      studentId: ['', Validators.required],
      classId: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadStudents();
    this.loadClasses();
    this.loadStudentClasses();
  }

  loadStudentClasses(): void {
    this.loading = true;
    if (this.selectedStudentId) {
      this.studentClassService.getById(this.selectedStudentId).subscribe(
        res => this.handleResponse(res),
        error => this.handleError()
      );
    } else if (this.selectedClassId) {
      this.studentClassService.getById(this.selectedClassId).subscribe(
        res => this.handleResponse(res),
        error => this.handleError()
      );
    } else {
      this.studentClassService.getAll().subscribe(
        res => this.handleResponse(res),
        error => this.handleError()
      );
    }
  }

  handleResponse(res: any): void {
    if (res.code === 1000 && res.result) {
      this.studentClasses = res.result;
    }
    this.loading = false;
  }

  handleError(): void {
    this.showMessage('Lỗi khi tải dữ liệu', 'danger');
    this.loading = false;
  }

  loadStudents(): void {
    this.studentService.getAll().subscribe(res => {
      if (res.code === 1000 && res.result) {
        this.students = res.result;
      }
    });
  }

  loadClasses(): void {
    this.classService.getAll().subscribe(res => {
      if (res.code === 1000 && res.result) {
        this.classes = res.result;
      }
    });
  }

  onFilterChange(): void {
    this.loadStudentClasses();
  }

  openModal(): void {
    this.showModal = true;
    this.studentClassForm.reset();
  }

  closeModal(): void {
    this.showModal = false;
    this.studentClassForm.reset();
  }

  onSubmit(): void {
    if (this.studentClassForm.invalid){
      return;
    }
    const data: StudentClass = this.studentClassForm.value;

    this.studentClassService.create(data).subscribe(
      res => {
        if (res.code === 1000) {
          this.showMessage('Gán học sinh vào lớp thành công', 'success');
          this.loadStudentClasses();
          this.closeModal();
        } else {
          this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
        }
      },
      error => this.showMessage('Lỗi khi thêm mới', 'danger')
    );
  }

  deleteStudentClass(sc: StudentClass): void {
    if (confirm('Bạn có chắc muốn xóa học sinh khỏi lớp này?')) {
      this.studentClassService.delete(sc.id).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Xóa thành công', 'success');
            this.loadStudentClasses();
          } else {
            this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
          }
        },
        error => this.showMessage('Lỗi khi xóa', 'danger')
      );
    }
  }

  getStudentName(studentId: number): string {
    const student = this.students.find(s => s.id === studentId);
    return student ? `${student.code} - ${student.name}` : '';
  }

  getClassName(classId: number): string {
    const cls = this.classes.find(c => c.id === classId);
    return cls ? cls.name : '';
  }

  showMessage(msg: string, type: string): void {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => {
      this.message = '';
    }, 3000);
  }
}

