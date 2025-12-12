import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { YearService } from '../../../core/service';
import { Year } from '../../../core/models';

@Component({
  selector: 'app-years',
  templateUrl: './years.component.html',
  styleUrls: ['./years.component.css']
})
export class YearsComponent implements OnInit {
  years: Year[] = [];
  filteredYears: Year[] = [];
  paginatedYears: Year[] = [];
  yearForm: FormGroup;
  loading = false;
  showModal = false;
  editMode = false;
  selectedYear: Year | null = null;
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
    private yearService: YearService,
    private fb: FormBuilder
  ) {
    this.yearForm = this.fb.group({
      name: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadYears();
  }

  loadYears(): void {
    this.loading = true;
    this.yearService.getAll().subscribe(
      res => {
        if (res.code === 1000 && res.result) {
          this.years = res.result;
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
    let filtered = [...this.years];

    // Search
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(y =>
        y.name?.toLowerCase().includes(term)
      );
    }

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;
      if (this.sortBy === 'id') {
        comparison = (a.id || 0) - (b.id || 0);
      } else if (this.sortBy === 'name') {
        comparison = (a.name || '').localeCompare(b.name || '');
      } else if (this.sortBy === 'startDate') {
        comparison = new Date(a.startDate || '').getTime() - new Date(b.startDate || '').getTime();
      }
      return this.sortOrder === 'asc' ? comparison : -comparison;
    });

    this.filteredYears = filtered;
    this.totalPages = Math.ceil(this.filteredYears.length / this.pageSize);
    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedYears = this.filteredYears.slice(start, end);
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
    return Math.min(this.currentPage * this.pageSize, this.filteredYears.length);
  }

  openModal(year?: Year): void {
    this.showModal = true;
    if (year) {
      this.editMode = true;
      this.selectedYear = year;
      this.yearForm.patchValue(year);
    } else {
      this.editMode = false;
      this.selectedYear = null;
      this.yearForm.reset();
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.yearForm.reset();
  }

  onSubmit(): void {
    if (this.yearForm.invalid) { return; }

    const yearData = this.yearForm.value;

    if (this.editMode && this.selectedYear?.id) {
      this.yearService.update(this.selectedYear.id, yearData).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Cập nhật thành công', 'success');
            this.loadYears();
            this.closeModal();
          }
        },
        error => {
          this.showMessage('Lỗi khi cập nhật', 'danger');
        }
      );
    } else {
      this.yearService.create(yearData).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Thêm mới thành công', 'success');
            this.loadYears();
            this.closeModal();
          }
        },
        error => {
          this.showMessage('Lỗi khi thêm mới', 'danger');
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

  deleteYear(id: number): void {
    if (confirm('Bạn có chắc chắn muốn xóa năm học này?')) {
      this.yearService.delete(id).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Xóa thành công', 'success');
            this.loadYears();
          }
        },
        error => {
          this.showMessage('Lỗi khi xóa', 'danger');
        }
      );
    }
  }

  calculateDuration(startDate: string, endDate: string): string {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const months = Math.floor(diffDays / 30);
    return `${months} tháng`;
  }
}

