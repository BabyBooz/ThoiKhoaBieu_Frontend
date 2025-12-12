import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-schedule-modal',
  templateUrl: './schedule-modal.component.html',
  styleUrls: ['./schedule-modal.component.css']
})
export class ScheduleModalComponent {
  @Input() isOpen: boolean = false;
  @Input() schedule: any = null;
  @Input() mode: 'view' | 'edit' | 'add' = 'view';
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();

  // Mock data for demo
  mockSchedule = {
    id: 1,
    subject: 'Toán học',
    subjectCode: 'MATH101',
    teacher: 'Nguyễn Văn A',
    teacherEmail: 'nguyenvana@school.edu.vn',
    class: '12A1',
    room: 'Phòng 101',
    dayOfWeek: 'Thứ 2',
    period: 1,
    timeStart: '07:00',
    timeEnd: '07:45',
    semester: 'Học kỳ 1 - 2024-2025',
    color: 'blue',
    description: 'Giải tích và đại số nâng cao',
    notes: 'Mang máy tính casio'
  };

  onClose() {
    this.close.emit();
  }

  onSave() {
    this.save.emit(this.schedule || this.mockSchedule);
  }

  onDelete() {
    this.delete.emit(this.schedule || this.mockSchedule);
  }

  onOverlayClick(event: Event) {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.onClose();
    }
  }
}

