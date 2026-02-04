import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PageLoaderComponent } from './components/page-loader/page-loader.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PageLoaderComponent],
  template: `
    <app-page-loader></app-page-loader>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}
