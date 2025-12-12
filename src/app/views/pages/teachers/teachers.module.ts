import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { TeachersComponent } from './teachers.component';

const routes: Routes = [
  { path: '', component: TeachersComponent }
];

@NgModule({
  declarations: [
    TeachersComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class TeachersModule { }
