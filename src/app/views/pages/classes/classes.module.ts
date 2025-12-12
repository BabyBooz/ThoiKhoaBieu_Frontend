import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { ClassesComponent } from './classes.component';

const routes: Routes = [
  { path: '', component: ClassesComponent }
];

@NgModule({
  declarations: [
    ClassesComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class ClassesModule {}
