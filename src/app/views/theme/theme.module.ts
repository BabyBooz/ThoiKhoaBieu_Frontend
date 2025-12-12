import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Timetable Components
import { TimetableGridComponent } from './timetable/timetable-grid/timetable-grid.component';
import { TimetableCellComponent } from './timetable/timetable-cell/timetable-cell.component';

// Dashboard Components
import { DashboardModernComponent } from './dashboard/dashboard-modern/dashboard-modern.component';
import { DashboardCardComponent } from './dashboard/dashboard-card/dashboard-card.component';

// Modal Components
import { ScheduleModalComponent } from './modal/schedule-modal/schedule-modal.component';

// Filter Components
import { FilterBarComponent } from './filter/filter-bar/filter-bar.component';

// Demo Component
import { UiDemoComponent } from './ui-demo/ui-demo.component';

@NgModule({
  declarations: [
    // Timetable
    TimetableGridComponent,
    TimetableCellComponent,

    // Dashboard
    DashboardModernComponent,
    DashboardCardComponent,

    // Modal
    ScheduleModalComponent,

    // Filter
    FilterBarComponent,

    // Demo
    UiDemoComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule
  ],
  exports: [
    // Timetable
    TimetableGridComponent,
    TimetableCellComponent,

    // Dashboard
    DashboardModernComponent,
    DashboardCardComponent,

    // Modal
    ScheduleModalComponent,

    // Filter
    FilterBarComponent,

    // Demo
    UiDemoComponent
  ]
})
export class ThemeModule { }

