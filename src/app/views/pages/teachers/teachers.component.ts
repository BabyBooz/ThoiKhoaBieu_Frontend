import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TeacherService } from '../../../core/service';
import { Teacher } from '../../../core/models';

@Component({
  selector: 'app-teachers',
  templateUrl: './teachers.component.html',
  styleUrls: ['./teachers.component.css']
})
export class TeachersComponent implements OnInit {
  teachers: Teacher[] = [];
  teacherForm: FormGroup;
  loading = false;
  showModal = false;
  editMode = false;
  selectedTeacher: Teacher | null = null;
  message = '';
  messageType = '';

  constructor(
    private teacherService: TeacherService,
    private fb: FormBuilder
  ) {
    this.teacherForm = this.fb.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      dob: [''],
      gender: [''],
      address: ['']
    });
  }

  ngOnInit(): void {
    this.loadTeachers();
  }

  loadTeachers(): void {
    this.loading = true;
    this.teacherService.getAll().subscribe(
      res => {
        if (res.code === 1000 && res.result) {
          this.teachers = res.result;
        }
        this.loading = false;
      },
      error => {
        this.showMessage('Lỗi khi tải dữ liệu', 'danger');
        this.loading = false;
      }
    );
  }

  openModal(teacher?: Teacher): void {
    this.showModal = true;
    if (teacher) {
      this.editMode = true;
      this.selectedTeacher = teacher;
      this.teacherForm.patchValue({
        code: teacher.code,
        name: teacher.name,
        email: teacher.email,
        phone: teacher.phone,
        dob: teacher.dob,
        gender: teacher.gender,
        address: teacher.address
      });
    } else {
      this.editMode = false;
      this.selectedTeacher = null;
      this.teacherForm.reset();
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.teacherForm.reset();
  }

  onSubmit(): void {
    if (this.teacherForm.invalid) return;

    const teacherData: Teacher = this.teacherForm.value;

    if (this.editMode && this.selectedTeacher?.id) {
      this.teacherService.update(this.selectedTeacher.id, teacherData).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Cập nhật giáo viên thành công', 'success');
            this.loadTeachers();
            this.closeModal();
          } else {
            this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
          }
        },
        error => this.showMessage('Lỗi khi cập nhật', 'danger')
      );
    } else {
      this.teacherService.create(teacherData).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Thêm giáo viên thành công', 'success');
            this.loadTeachers();
            this.closeModal();
          } else {
            this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
          }
        },
        error => this.showMessage('Lỗi khi thêm mới', 'danger')
      );
    }
  }

  deleteTeacher(teacher: Teacher): void {
    if (confirm(`Bạn có chắc muốn xóa giáo viên "${teacher.name}"?`)) {
      this.teacherService.delete(teacher.id!).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Xóa giáo viên thành công', 'success');
            this.loadTeachers();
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

