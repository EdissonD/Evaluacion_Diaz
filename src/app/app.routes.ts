import { Routes } from '@angular/router';
import { MainComponent } from './main/main_component';

export const routes: Routes = [
  { path: '', component: MainComponent },

  { path: '**', redirectTo: '' }
];

