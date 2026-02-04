import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  email = '';
  subscribeStatus: 'idle' | 'loading' | 'success' | 'error' = 'idle';

  schedule = [
    { day: 'Monday', hours: '6am - 9pm' },
    { day: 'Tue-Fri', hours: '6am - 10pm' },
    { day: 'Saturday', hours: '8am - 6pm' },
    { day: 'Sunday', hours: '9am - 4pm' }
  ];

  quickLinks = [
    { label: 'About Us', href: '#about' },
    { label: 'Our Classes', href: '#classes' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Membership', href: '#pricing' }
  ];

  constructor(private apiService: ApiService) {}

  subscribeNewsletter() {
    if (!this.email || !this.email.includes('@')) {
      return;
    }

    this.subscribeStatus = 'loading';

    this.apiService.subscribeNewsletter(this.email).subscribe({
      next: () => {
        this.subscribeStatus = 'success';
        this.email = '';
        setTimeout(() => {
          this.subscribeStatus = 'idle';
        }, 3000);
      },
      error: () => {
        this.subscribeStatus = 'error';
        setTimeout(() => {
          this.subscribeStatus = 'idle';
        }, 3000);
      }
    });
  }

  scrollTo(event: Event, href: string) {
    event.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
