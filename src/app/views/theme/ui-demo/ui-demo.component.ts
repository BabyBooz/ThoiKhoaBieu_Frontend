import { Component } from '@angular/core';

@Component({
  selector: 'app-ui-demo',
  templateUrl: './ui-demo.component.html',
  styleUrls: ['./ui-demo.component.css']
})
export class UiDemoComponent {
  showModal = false;
  modalMode: 'view' | 'edit' | 'add' = 'view';

  // Mock data for filter bar
  mockClasses = [
    { id: 1, name: '10A1' },
    { id: 2, name: '10A2' },
    { id: 3, name: '11A1' },
    { id: 4, name: '11A2' }
  ];

  mockTeachers = [
    { id: 1, name: 'Nguyễn Văn A' },
    { id: 2, name: 'Trần Thị B' },
    { id: 3, name: 'Lê Văn C' }
  ];

  mockSemesters = [
    { id: 1, name: 'HK1 - 2024-2025' },
    { id: 2, name: 'HK2 - 2024-2025' }
  ];

  openViewModal() {
    this.modalMode = 'view';
    this.showModal = true;
  }

  openEditModal() {
    this.modalMode = 'edit';
    this.showModal = true;
  }

  openAddModal() {
    this.modalMode = 'add';
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  onFilterChange(filters: any) {
    console.log('Filter changed:', filters);
  }

  onSearch(term: string) {
    console.log('Search:', term);
  }
}

