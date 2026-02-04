import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { DisciplineDetailComponent } from './pages/discipline-detail/discipline-detail.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'discipline/:id', component: DisciplineDetailComponent },
  { path: '**', redirectTo: '' }
];
