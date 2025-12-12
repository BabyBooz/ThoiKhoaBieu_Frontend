import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Semester, Year } from '../../../core/models';
import { SemesterService, YearService } from '../../../core/service';

@Component({
  selector: 'app-semesters',
  templateUrl: './semesters.component.html',
  styleUrls: ['./semesters.component.css']
})
export class SemestersComponent implements OnInit {

  semesters: Semester[] = [];
  filteredSemesters: Semester[] = [];
  paginatedSemesters: Semester[] = [];
  years: Year[] = [];
  semesterForm!: FormGroup;
  loading = false;

  showModal = false;
  editMode = false;
  selectedSemester: Semester | null = null;

  message = '';
  messageType = '';

  // Pagination
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;
  pageSizeOptions = [5, 10, 20, 50];

  // Search & Filter
  searchTerm = '';
  filterYearId = '';
  filterCurrent = '';
  sortBy = 'id';
  sortOrder: 'asc' | 'desc' = 'asc';

  constructor(
    private semesterService: SemesterService,
    private yearService: YearService,
    private fb: FormBuilder
  ) {}

  // ---------------- INIT -------------------
  ngOnInit(): void {
    this.semesterForm = this.fb.group({
      name: ['', Validators.required],
      yearId: ['', Validators.required],
      semesterNumber: [1, [Validators.required, Validators.min(1), Validators.max(2)]],
      semesterCurrent: [0, Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
    });

    this.loadSemesters();
    this.loadYears();
  }

  // ---------------- LOAD DATA -------------------
  loadSemesters(): void {
    this.loading = true;
    this.semesterService.getAll().subscribe({
      next: res => {
        if (res.code === 1000 && res.result) {
          this.semesters = res.result;
          this.applyFilters();
        }
        this.loading = false;
      },
      error: () => {
        this.showMessage('Lỗi khi tải dữ liệu', 'danger');
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    let filtered = [...this.semesters];

    // Search
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(s =>
        s.name?.toLowerCase().includes(term) ||
        s.yearName?.toLowerCase().includes(term)
      );
    }

    // Filter by year
    if (this.filterYearId) {
      filtered = filtered.filter(s => s.yearId?.toString() === this.filterYearId);
    }

    // Filter by current
    if (this.filterCurrent) {
      filtered = filtered.filter(s => s.semesterCurrent?.toString() === this.filterCurrent);
    }

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;
      if (this.sortBy === 'id') {
        comparison = (a.id || 0) - (b.id || 0);
      } else if (this.sortBy === 'name') {
        comparison = (a.name || '').localeCompare(b.name || '');
      } else if (this.sortBy === 'yearName') {
        comparison = (a.yearName || '').localeCompare(b.yearName || '');
      } else if (this.sortBy === 'startDate') {
        comparison = new Date(a.startDate || '').getTime() - new Date(b.startDate || '').getTime();
      }
      return this.sortOrder === 'asc' ? comparison : -comparison;
    });

    this.filteredSemesters = filtered;
    this.totalPages = Math.ceil(this.filteredSemesters.length / this.pageSize);
    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedSemesters = this.filteredSemesters.slice(start, end);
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
    return Math.min(this.currentPage * this.pageSize, this.filteredSemesters.length);
  }

  loadYears(): void {
    this.yearService.getAll().subscribe({
      next: res => {
        if (res.code === 1000 && res.result) {
          this.years = res.result;
        }
      },
      error: () => this.showMessage('Lỗi khi tải dữ liệu năm', 'danger')
    });
  }

  // ---------------- MODAL -------------------
  openModal(semester?: Semester): void {
    this.showModal = true;

    if (semester) {
      this.editMode = true;
      this.selectedSemester = semester;
      this.semesterForm.patchValue(semester);
    } else {
      this.editMode = false;
      this.selectedSemester = null;
      this.semesterForm.reset({ semesterNumber: 1, semesterCurrent: 0 });
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.semesterForm.reset();
  }

  // ---------------- CRUD -------------------
  onSubmit(): void {
    if (this.semesterForm.invalid) { return; }

    const data = this.semesterForm.value;

    if (this.editMode && this.selectedSemester?.id) {
      this.updateSemester(this.selectedSemester.id, data);
    } else {
      this.createSemester(data);
    }
  }

  private createSemester(data: any): void {
    this.semesterService.create(data).subscribe({
      next: res => {
        if (res.code === 1000) {
          this.showMessage('Thêm mới thành công', 'success');
          this.loadSemesters();
          this.closeModal();
        }
      },
      error: () => this.showMessage('Lỗi khi thêm mới', 'danger')
    });
  }

  private updateSemester(id: number, data: any): void {
    this.semesterService.update(id, data).subscribe({
      next: res => {
        if (res.code === 1000) {
          this.showMessage('Cập nhật thành công', 'success');
          this.loadSemesters();
          this.closeModal();
        }
      },
      error: () => this.showMessage('Lỗi khi cập nhật', 'danger')
    });
  }

  deleteSemester(id: number): void {
    if (!confirm('Bạn có chắc chắn muốn xóa?')) { return; }

    this.semesterService.delete(id).subscribe({
      next: res => {
        if (res.code === 1000) {
          this.showMessage('Xóa thành công', 'success');
          this.loadSemesters();
        }
      },
      error: () => this.showMessage('Lỗi khi xóa', 'danger')
    });
  }

  // ---------------- MESSAGE -------------------
  showMessage(msg: string, type: string): void {
    this.message = msg;
    this.messageType = type;

    setTimeout(() => {
      this.message = '';
      this.messageType = '';
    }, 3000);
  }
}
