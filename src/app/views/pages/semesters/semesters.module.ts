import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { SemestersComponent } from './semesters.component';

const routes: Routes = [
  { path: '', component: SemestersComponent }
];

@NgModule({
  declarations: [
    SemestersComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class SemestersModule {}

