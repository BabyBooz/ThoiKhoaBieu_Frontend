import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClassService, TeacherService, GradeLevelService } from '../../../core/service';
import { Class, Teacher, GradeLevel } from '../../../core/models';

@Component({
  selector: 'app-classes',
  templateUrl: './classes.component.html',
  styleUrls: ['./classes.component.css']
})
export class ClassesComponent implements OnInit {
  classes: Class[] = [];
  teachers: Teacher[] = [];
  gradeLevels: GradeLevel[] = [];
  classForm: FormGroup;
  loading = false;
  showModal = false;
  editMode = false;
  selectedClass: Class | null = null;
  message = '';
  messageType = '';

  constructor(
    private classService: ClassService,
    private teacherService: TeacherService,
    private gradeLevelService: GradeLevelService,
    private fb: FormBuilder
  ) {
    this.classForm = this.fb.group({
      name: ['', Validators.required],
      code: ['', Validators.required],
      gradeLevelId: ['', Validators.required],
      teacherId: ['']
    });
  }

  ngOnInit(): void {
    this.loadClasses();
    this.loadTeachers();
    this.loadGradeLevels();
  }

  loadClasses(): void {
    this.loading = true;
    this.classService.getAll().subscribe(
      res => {
        if (res.code === 1000 && res.result) {
          this.classes = res.result;
        }
        this.loading = false;
      },
      error => {
        this.showMessage('Lỗi khi tải dữ liệu', 'danger');
        this.loading = false;
      }
    );
  }

  loadTeachers(): void {
    this.teacherService.getAll().subscribe(
      res => {
        if (res.code === 1000 && res.result) {
          this.teachers = res.result;
        }
      }
    );
  }

  loadGradeLevels(): void {
    this.gradeLevelService.getAll().subscribe(
      res => {
        if (res.code === 1000 && res.result) {
          this.gradeLevels = res.result;
        }
      }
    );
  }

  openModal(classObj?: Class): void {
    this.showModal = true;
    if (classObj) {
      this.editMode = true;
      this.selectedClass = classObj;
      this.classForm.patchValue({
        name: classObj.name,
        code: classObj.code,
        gradeLevelId: classObj.gradeLevelId,
        teacherId: classObj.teacherId
      });
    } else {
      this.editMode = false;
      this.selectedClass = null;
      this.classForm.reset();
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.classForm.reset();
  }

  onSubmit(): void {
    if (this.classForm.invalid) {
      return;
    }

    const classData: Class = this.classForm.value;

    if (this.editMode && this.selectedClass?.id) {
      this.classService.update(this.selectedClass.id, classData).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Cập nhật lớp học thành công', 'success');
            this.loadClasses();
            this.closeModal();
          } else {
            this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
          }
        },
        error => this.showMessage('Lỗi khi cập nhật', 'danger')
      );
    } else {
      this.classService.create(classData).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Thêm lớp học thành công', 'success');
            this.loadClasses();
            this.closeModal();
          } else {
            this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
          }
        },
        error => this.showMessage('Lỗi khi thêm mới', 'danger')
      );
    }
  }

  deleteClass(classObj: Class): void {
    if (confirm(`Bạn có chắc muốn xóa lớp "${classObj.name}"?`)) {
      this.classService.delete(classObj.id).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Xóa lớp học thành công', 'success');
            this.loadClasses();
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

  getGradeLevelName(gradeLevelId: number): string {
    const gradeLevel = this.gradeLevels.find(g => g.id === gradeLevelId);
    return gradeLevel ? gradeLevel.name : '';
  }

  showMessage(msg: string, type: string): void {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => {
      this.message = '';
    }, 3000);
  }
}
