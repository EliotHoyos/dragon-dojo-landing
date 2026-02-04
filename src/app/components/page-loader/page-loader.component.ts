import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-loader.component.html',
  styleUrls: ['./page-loader.component.scss']
})
export class PageLoaderComponent implements OnInit {
  isLoading = true;

  ngOnInit() {
    // Simulate loading time (2.5 seconds)
    setTimeout(() => {
      this.isLoading = false;
    }, 2500);
  }
}
