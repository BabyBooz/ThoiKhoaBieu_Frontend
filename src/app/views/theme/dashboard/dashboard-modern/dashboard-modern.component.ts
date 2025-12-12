import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-modern',
  templateUrl: './dashboard-modern.component.html',
  styleUrls: ['./dashboard-modern.component.css']
})
export class DashboardModernComponent {
  currentDate = new Date();

  // Mock data
  stats = {
    totalSchedules: 156,
    todayClasses: 8,
    teachers: 42,
    students: 1250
  };

  todaySchedules = [
    { id: 1, time: '07:00 - 07:45', subject: 'Toán học', teacher: 'Nguyễn Văn A', room: 'P.101', class: '12A1', color: 'blue', status: 'completed' },
    { id: 2, time: '07:50 - 08:35', subject: 'Vật lý', teacher: 'Trần Thị B', room: 'P.102', class: '12A1', color: 'purple', status: 'completed' },
    { id: 3, time: '08:50 - 09:35', subject: 'Hóa học', teacher: 'Lê Văn C', room: 'P.Lab 1', class: '12A1', color: 'green', status: 'ongoing' },
    { id: 4, time: '09:40 - 10:25', subject: 'Ngữ văn', teacher: 'Phạm Thị D', room: 'P.103', class: '12A1', color: 'pink', status: 'upcoming' },
    { id: 5, time: '10:30 - 11:15', subject: 'Tiếng Anh', teacher: 'Hoàng Văn E', room: 'P.104', class: '12A1', color: 'orange', status: 'upcoming' },
  ];

  notifications = [
    { id: 1, type: 'info', title: 'Lịch họp giáo viên', message: 'Họp giao ban lúc 14:00 ngày mai', time: '2 giờ trước', icon: '📢' },
    { id: 2, type: 'warning', title: 'Thay đổi lịch dạy', message: 'Thầy Nguyễn Văn A nghỉ phép, cần bố trí GV thay', time: '5 giờ trước', icon: '⚠️' },
    { id: 3, type: 'success', title: 'Hoàn thành TKB', message: 'Thời khóa biểu học kỳ 2 đã được phê duyệt', time: '1 ngày trước', icon: '✅' },
  ];

  quickStats = [
    { label: 'Tiết hôm nay', value: 8, icon: '📚', color: 'blue' },
    { label: 'Tiết đã hoàn thành', value: 2, icon: '✅', color: 'green' },
    { label: 'Tiết đang diễn ra', value: 1, icon: '🎯', color: 'orange' },
    { label: 'Tiết sắp tới', value: 5, icon: '⏰', color: 'purple' },
  ];
}

