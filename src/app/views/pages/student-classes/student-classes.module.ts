import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { StudentClassesComponent } from './student-classes.component';

const routes: Routes = [
  { path: '', component: StudentClassesComponent }
];

@NgModule({
  declarations: [
    StudentClassesComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class StudentClassesModule {}
