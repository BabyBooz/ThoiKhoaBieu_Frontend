import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { YearsComponent } from './years.component';

const routes: Routes = [
  { path: '', component: YearsComponent }
];

@NgModule({
  declarations: [
    YearsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class YearsModule {}

