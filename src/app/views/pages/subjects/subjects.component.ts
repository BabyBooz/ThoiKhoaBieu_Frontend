import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SubjectService } from '../../../core/service';
import { Subject } from '../../../core/models';

@Component({
  selector: 'app-subjects',
  templateUrl: './subjects.component.html',
  styleUrls: ['./subjects.component.css']
})
export class SubjectsComponent implements OnInit {
  subjects: Subject[] = [];
  filteredSubjects: Subject[] = [];
  paginatedSubjects: Subject[] = [];
  subjectForm: FormGroup;
  loading = false;
  showModal = false;
  editMode = false;
  selectedSubject: Subject | null = null;
  message = '';
  messageType = '';

  // Pagination
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;
  pageSizeOptions = [5, 10, 20, 50];

  // Search & Filter
  searchTerm = '';
  sortBy = 'id';
  sortOrder: 'asc' | 'desc' = 'asc';

  constructor(
    private subjectService: SubjectService,
    private fb: FormBuilder
  ) {
    this.subjectForm = this.fb.group({
      name: ['', Validators.required],
      code: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit(): void {
    this.loadSubjects();
  }

  loadSubjects(): void {
    this.loading = true;
    this.subjectService.getAll().subscribe(
      res => {
        if (res.code === 1000 && res.result) {
          this.subjects = res.result;
          this.applyFilters();
        }
        this.loading = false;
      },
      error => {
        this.showMessage('Lỗi khi tải dữ liệu', 'danger');
        this.loading = false;
      }
    );
  }

  applyFilters(): void {
    let filtered = [...this.subjects];

    // Search
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(s =>
        s.name?.toLowerCase().includes(term) ||
        s.code?.toLowerCase().includes(term) ||
        s.description?.toLowerCase().includes(term)
      );
    }

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;
      if (this.sortBy === 'id') {
        comparison = (a.id || 0) - (b.id || 0);
      } else if (this.sortBy === 'name') {
        comparison = (a.name || '').localeCompare(b.name || '');
      } else if (this.sortBy === 'code') {
        comparison = (a.code || '').localeCompare(b.code || '');
      }
      return this.sortOrder === 'asc' ? comparison : -comparison;
    });

    this.filteredSubjects = filtered;
    this.totalPages = Math.ceil(this.filteredSubjects.length / this.pageSize);
    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedSubjects = this.filteredSubjects.slice(start, end);
  }

  onSearch(term: string): void {
    this.searchTerm = term;
    this.applyFilters();
  }

  onSort(field: string): void {
    if (this.sortBy === field) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = field;
      this.sortOrder = 'asc';
    }
    this.applyFilters();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.updatePagination();
  }

  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.applyFilters();
  }

  get pageNumbers(): number[] {
    const pages = [];
    for (let i = 1; i <= this.totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }

  get startIndex(): number {
    return (this.currentPage - 1) * this.pageSize + 1;
  }

  get endIndex(): number {
    return Math.min(this.currentPage * this.pageSize, this.filteredSubjects.length);
  }

  openModal(subject?: Subject): void {
    this.showModal = true;
    if (subject) {
      this.editMode = true;
      this.selectedSubject = subject;
      this.subjectForm.patchValue(subject);
    } else {
      this.editMode = false;
      this.selectedSubject = null;
      this.subjectForm.reset();
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.subjectForm.reset();
  }

  onSubmit(): void {
    if (this.subjectForm.invalid) {
      return;
    }

    const subjectData = this.subjectForm.value;

    if (this.editMode && this.selectedSubject?.id) {
      this.subjectService.update(this.selectedSubject.id, subjectData).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Cập nhật thành công', 'success');
            this.loadSubjects();
            this.closeModal();
          }
        },
        error => {
          this.showMessage('Lỗi khi cập nhật', 'danger');
        }
      );
    } else {
      this.subjectService.create(subjectData).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Thêm mới thành công', 'success');
            this.loadSubjects();
            this.closeModal();
          }
        },
        error => {
          this.showMessage('Lỗi khi thêm mới', 'danger');
        }
      );
    }
  }

  deleteSubject(id: number): void {
    if (confirm('Bạn có chắc chắn muốn xóa?')) {
      this.subjectService.delete(id).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Xóa thành công', 'success');
            this.loadSubjects();
          }
        },
        error => {
          this.showMessage('Lỗi khi xóa', 'danger');
        }
      );
    }
  }

  showMessage(msg: string, type: string): void {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => {
      this.message = '';
      this.messageType = '';
    }, 3000);
  }
}

