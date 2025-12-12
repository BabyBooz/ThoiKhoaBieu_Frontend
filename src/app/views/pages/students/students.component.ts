import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentService } from '../../../core/service';
import { Student } from '../../../core/models';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css']
})
export class StudentsComponent implements OnInit {
  students: Student[] = [];
  studentForm: FormGroup;
  loading = false;
  showModal = false;
  editMode = false;
  selectedStudent: Student | null = null;
  message = '';
  messageType = '';

  constructor(
    private studentService: StudentService,
    private fb: FormBuilder
  ) {
    this.studentForm = this.fb.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      email: ['', Validators.email],
      phone: [''],
      dob: [''],
      gender: [''],
      address: ['']
    });
  }

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.loading = true;
    this.studentService.getAll().subscribe(
      res => {
        if (res.code === 1000 && res.result) {
          this.students = res.result;
        }
        this.loading = false;
      },
      error => {
        this.showMessage('Lỗi khi tải dữ liệu', 'danger');
        this.loading = false;
      }
    );
  }

  openModal(student?: Student): void {
    this.showModal = true;
    if (student) {
      this.editMode = true;
      this.selectedStudent = student;
      this.studentForm.patchValue({
        code: student.code,
        name: student.name,
        email: student.email,
        phone: student.phone,
        dob: student.dob,
        gender: student.gender,
        address: student.address
      });
    } else {
      this.editMode = false;
      this.selectedStudent = null;
      this.studentForm.reset();
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.studentForm.reset();
  }

  onSubmit(): void {
    if (this.studentForm.invalid) return;

    const studentData: Student = this.studentForm.value;

    if (this.editMode && this.selectedStudent?.id) {
      this.studentService.update(this.selectedStudent.id, studentData).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Cập nhật học sinh thành công', 'success');
            this.loadStudents();
            this.closeModal();
          } else {
            this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
          }
        },
        error => this.showMessage('Lỗi khi cập nhật', 'danger')
      );
    } else {
      this.studentService.create(studentData).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Thêm học sinh thành công', 'success');
            this.loadStudents();
            this.closeModal();
          } else {
            this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
          }
        },
        error => this.showMessage('Lỗi khi thêm mới', 'danger')
      );
    }
  }

  deleteStudent(student: Student): void {
    if (confirm(`Bạn có chắc muốn xóa học sinh "${student.name}"?`)) {
      this.studentService.delete(student.id!).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Xóa học sinh thành công', 'success');
            this.loadStudents();
          } else {
            this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
          }
        },
        error => this.showMessage('Lỗi khi xóa', 'danger')
      );
    }
  }

  showMessage(msg: string, type: string): void {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => {
      this.message = '';
    }, 3000);
  }
}

