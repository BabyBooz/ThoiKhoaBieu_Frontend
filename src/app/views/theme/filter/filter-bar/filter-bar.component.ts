import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-filter-bar',
  templateUrl: './filter-bar.component.html',
  styleUrls: ['./filter-bar.component.css']
})
export class FilterBarComponent {
  @Input() classes: any[] = [];
  @Input() teachers: any[] = [];
  @Input() semesters: any[] = [];
  @Output() searchChange = new EventEmitter<string>();
  @Output() filterChange = new EventEmitter<any>();

  searchTerm = '';
  selectedClass = '';
  selectedTeacher = '';
  selectedSemester = '';

  onSearch(): void {
    this.searchChange.emit(this.searchTerm);
    this.emitFilterChange();
  }

  onFilterChange(): void {
    this.emitFilterChange();
  }

  private emitFilterChange(): void {
    this.filterChange.emit({
      searchTerm: this.searchTerm,
      classId: this.selectedClass,
      teacherId: this.selectedTeacher,
      semesterId: this.selectedSemester
    });
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedClass = '';
    this.selectedTeacher = '';
    this.selectedSemester = '';
    this.emitFilterChange();
  }

  getClassName(classId: string): string {
    const cls = this.classes.find(c => c.id?.toString() === classId);
    return cls ? cls.name : '';
  }

  getTeacherName(teacherId: string): string {
    const teacher = this.teachers.find(t => t.id?.toString() === teacherId);
    return teacher ? teacher.name : '';
  }

  getSemesterName(semesterId: string): string {
    const semester = this.semesters.find(s => s.id?.toString() === semesterId);
    return semester ? semester.name : '';
  }
}

