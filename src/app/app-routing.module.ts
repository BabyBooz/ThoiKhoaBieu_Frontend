import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', loadChildren: () => import('./views/pages/dashboard/dashboard.module').then(m => m.DashboardModule) },
  { path: 'years', loadChildren: () => import('./views/pages/years/years.module').then(m => m.YearsModule) },
  { path: 'semesters', loadChildren: () => import('./views/pages/semesters/semesters.module').then(m => m.SemestersModule) },
  { path: 'subjects', loadChildren: () => import('./views/pages/subjects/subjects.module').then(m => m.SubjectsModule) },
  { path: 'teachers', loadChildren: () => import('./views/pages/teachers/teachers.module').then(m => m.TeachersModule) },
  { path: 'students', loadChildren: () => import('./views/pages/students/students.module').then(m => m.StudentsModule) },
  { path: 'classes', loadChildren: () => import('./views/pages/classes/classes.module').then(m => m.ClassesModule) },
  { path: 'schedules', loadChildren: () => import('./views/pages/schedules/schedules.module').then(m => m.SchedulesModule) },
  { path: 'period-times', loadChildren: () => import('./views/pages/period-times/period-times.module').then(m => m.PeriodTimesModule) },
  // tslint:disable-next-line:max-line-length
  { path: 'teacher-subjects', loadChildren: () => import('./views/pages/teacher-subjects/teacher-subjects.module').then(m => m.TeacherSubjectsModule) },
  // tslint:disable-next-line:max-line-length
  { path: 'student-classes', loadChildren: () => import('./views/pages/student-classes/student-classes.module').then(m => m.StudentClassesModule) },

  // UI Demo Page
  { path: 'ui-demo', loadChildren: () => import('./views/theme/ui-demo/ui-demo.module').then(m => m.UiDemoModule) },

  { path: '**', redirectTo: 'dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
