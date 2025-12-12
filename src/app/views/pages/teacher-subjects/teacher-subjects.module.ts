import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { TeacherSubjectsComponent } from './teacher-subjects.component';

const routes: Routes = [
  { path: '', component: TeacherSubjectsComponent }
];

@NgModule({
  declarations: [
    TeacherSubjectsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class TeacherSubjectsModule {}
