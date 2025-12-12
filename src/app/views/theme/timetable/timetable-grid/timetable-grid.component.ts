import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-timetable-grid',
  templateUrl: './timetable-grid.component.html',
  styleUrls: ['./timetable-grid.component.css']
})
export class TimetableGridComponent {
  @Input() schedules: any[] = [];
  @Output() cellClick = new EventEmitter<any>();
  @Output() scheduleClick = new EventEmitter<any>();

  // Mock data for demo
  daysOfWeek = [
    { value: 2, label: 'Thứ 2', shortLabel: 'T2' },
    { value: 3, label: 'Thứ 3', shortLabel: 'T3' },
    { value: 4, label: 'Thứ 4', shortLabel: 'T4' },
    { value: 5, label: 'Thứ 5', shortLabel: 'T5' },
    { value: 6, label: 'Thứ 6', shortLabel: 'T6' },
    { value: 7, label: 'Thứ 7', shortLabel: 'T7' },
    { value: 8, label: 'Chủ nhật', shortLabel: 'CN' }
  ];

  periods = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  // Mock schedules data
  mockSchedules = [
    { id: 1, dayOfWeek: 2, periodNumber: 1, subject: 'Toán học', teacher: 'Nguyễn Văn A', room: 'P.101', color: 'blue' },
    { id: 2, dayOfWeek: 2, periodNumber: 2, subject: 'Toán học', teacher: 'Nguyễn Văn A', room: 'P.101', color: 'blue' },
    { id: 3, dayOfWeek: 2, periodNumber: 3, subject: 'Vật lý', teacher: 'Trần Thị B', room: 'P.102', color: 'purple' },
    { id: 4, dayOfWeek: 3, periodNumber: 1, subject: 'Hóa học', teacher: 'Lê Văn C', room: 'P.Lab 1', color: 'green' },
    { id: 5, dayOfWeek: 3, periodNumber: 2, subject: 'Hóa học', teacher: 'Lê Văn C', room: 'P.Lab 1', color: 'green' },
    { id: 6, dayOfWeek: 3, periodNumber: 4, subject: 'Ngữ văn', teacher: 'Phạm Thị D', room: 'P.103', color: 'pink' },
    { id: 7, dayOfWeek: 3, periodNumber: 5, subject: 'Ngữ văn', teacher: 'Phạm Thị D', room: 'P.103', color: 'pink' },
    { id: 8, dayOfWeek: 4, periodNumber: 1, subject: 'Tiếng Anh', teacher: 'Hoàng Văn E', room: 'P.104', color: 'orange' },
    { id: 9, dayOfWeek: 4, periodNumber: 2, subject: 'Tiếng Anh', teacher: 'Hoàng Văn E', room: 'P.104', color: 'orange' },
    { id: 10, dayOfWeek: 4, periodNumber: 3, subject: 'Sinh học', teacher: 'Vũ Thị F', room: 'P.Lab 2', color: 'teal' },
    { id: 11, dayOfWeek: 5, periodNumber: 1, subject: 'Lịch sử', teacher: 'Đỗ Văn G', room: 'P.105', color: 'amber' },
    { id: 12, dayOfWeek: 5, periodNumber: 2, subject: 'Địa lý', teacher: 'Ngô Thị H', room: 'P.105', color: 'cyan' },
    { id: 13, dayOfWeek: 5, periodNumber: 4, subject: 'GDCD', teacher: 'Bùi Văn I', room: 'P.106', color: 'indigo' },
    { id: 14, dayOfWeek: 6, periodNumber: 1, subject: 'Thể dục', teacher: 'Trương Văn K', room: 'Sân TT', color: 'red' },
    { id: 15, dayOfWeek: 6, periodNumber: 2, subject: 'Thể dục', teacher: 'Trương Văn K', room: 'Sân TT', color: 'red' },
    { id: 16, dayOfWeek: 6, periodNumber: 3, subject: 'Tin học', teacher: 'Mai Thị L', room: 'P.Máy', color: 'slate' },
    { id: 17, dayOfWeek: 6, periodNumber: 4, subject: 'Tin học', teacher: 'Mai Thị L', room: 'P.Máy', color: 'slate' },
    { id: 18, dayOfWeek: 7, periodNumber: 1, subject: 'Toán học', teacher: 'Nguyễn Văn A', room: 'P.101', color: 'blue' },
    { id: 19, dayOfWeek: 7, periodNumber: 2, subject: 'Vật lý', teacher: 'Trần Thị B', room: 'P.102', color: 'purple' },
  ];

  periodTimes = [
    { period: 1, start: '07:00', end: '07:45' },
    { period: 2, start: '07:50', end: '08:35' },
    { period: 3, start: '08:50', end: '09:35' },
    { period: 4, start: '09:40', end: '10:25' },
    { period: 5, start: '10:30', end: '11:15' },
    { period: 6, start: '13:00', end: '13:45' },
    { period: 7, start: '13:50', end: '14:35' },
    { period: 8, start: '14:50', end: '15:35' },
    { period: 9, start: '15:40', end: '16:25' },
    { period: 10, start: '16:30', end: '17:15' }
  ];

  getScheduleAt(day: number, period: number) {
    return this.mockSchedules.find(s => s.dayOfWeek === day && s.periodNumber === period);
  }

  getPeriodTime(period: number) {
    return this.periodTimes.find(p => p.period === period);
  }

  onCellClick(day: number, period: number) {
    this.cellClick.emit({ day, period });
  }

  onScheduleClick(schedule: any, event: Event) {
    event.stopPropagation();
    this.scheduleClick.emit(schedule);
  }
}

