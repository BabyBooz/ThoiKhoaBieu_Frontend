import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PeriodTimeService } from '../../../core/service';
import { PeriodTime } from '../../../core/models';

@Component({
  selector: 'app-period-times',
  templateUrl: './period-times.component.html',
  styleUrls: ['./period-times.component.css']
})
export class PeriodTimesComponent implements OnInit {
  periodTimes: PeriodTime[] = [];
  periodTimeForm: FormGroup;
  loading = false;
  showModal = false;
  editMode = false;
  selectedPeriodTime: PeriodTime | null = null;
  message = '';
  messageType = '';

  constructor(
    private periodTimeService: PeriodTimeService,
    private fb: FormBuilder
  ) {
    this.periodTimeForm = this.fb.group({
      periodNumber: ['', [Validators.required, Validators.min(1)]],
      startTime: ['', Validators.required],
      endTime: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadPeriodTimes();
  }

  loadPeriodTimes(): void {
    this.loading = true;
    this.periodTimeService.getAll().subscribe(
      res => {
        if (res.code === 1000 && res.result) {
          this.periodTimes = res.result.sort((a, b) => a.periodNumber - b.periodNumber);
        }
        this.loading = false;
      },
      error => {
        this.showMessage('Lỗi khi tải dữ liệu', 'danger');
        this.loading = false;
      }
    );
  }

  openModal(periodTime?: PeriodTime): void {
    this.showModal = true;
    if (periodTime) {
      this.editMode = true;
      this.selectedPeriodTime = periodTime;
      this.periodTimeForm.patchValue({
        periodNumber: periodTime.periodNumber,
        startTime: periodTime.startTime,
        endTime: periodTime.endTime
      });
    } else {
      this.editMode = false;
      this.selectedPeriodTime = null;
      this.periodTimeForm.reset();
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.periodTimeForm.reset();
  }

  onSubmit(): void {
    if (this.periodTimeForm.invalid) return;

    const periodTimeData: PeriodTime = this.periodTimeForm.value;

    if (this.editMode && this.selectedPeriodTime?.id) {
      this.periodTimeService.update(this.selectedPeriodTime.id, periodTimeData).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Cập nhật khung giờ thành công', 'success');
            this.loadPeriodTimes();
            this.closeModal();
          } else {
            this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
          }
        },
        error => this.showMessage('Lỗi khi cập nhật', 'danger')
      );
    } else {
      this.periodTimeService.create(periodTimeData).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Thêm khung giờ thành công', 'success');
            this.loadPeriodTimes();
            this.closeModal();
          } else {
            this.showMessage(res.message || 'Có lỗi xảy ra', 'danger');
          }
        },
        error => this.showMessage('Lỗi khi thêm mới', 'danger')
      );
    }
  }

  deletePeriodTime(periodTime: PeriodTime): void {
    if (confirm(`Bạn có chắc muốn xóa tiết ${periodTime.periodNumber}?`)) {
      this.periodTimeService.delete(periodTime.id!).subscribe(
        res => {
          if (res.code === 1000) {
            this.showMessage('Xóa khung giờ thành công', 'success');
            this.loadPeriodTimes();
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

