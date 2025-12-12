import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { UiDemoComponent } from './ui-demo.component';
import { ThemeModule } from '../theme.module';

const routes: Routes = [
  { path: '', component: UiDemoComponent }
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes),
    ThemeModule
  ]
})
export class UiDemoModule { }

