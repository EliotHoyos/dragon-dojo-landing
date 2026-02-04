import { Component, OnInit, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.component.html',
  styleUrls: ['./features.component.scss']
})
export class FeaturesComponent implements OnInit {
  @ViewChildren('featureCard') featureCards!: QueryList<ElementRef>;

  leftFeatures: Feature[] = [
    {
      icon: 'trophy',
      title: 'PROFESSIONAL TRAINING',
      description: 'Learn from world champions and certified masters with decades of experience.'
    },
    {
      icon: 'users',
      title: 'SMALL CLASS SIZES',
      description: 'Personalized attention with maximum 12 students per class.'
    },
    {
      icon: 'calendar',
      title: 'FLEXIBLE SCHEDULE',
      description: 'Multiple class times available throughout the week.'
    }
  ];

  rightFeatures: Feature[] = [
    {
      icon: 'shield',
      title: 'SELF DEFENSE',
      description: 'Practical techniques for real-world self defense situations.'
    },
    {
      icon: 'heart',
      title: 'FITNESS & HEALTH',
      description: 'Improve your physical conditioning and mental wellness.'
    },
    {
      icon: 'award',
      title: 'COMPETITION PREP',
      description: 'Training programs for local, national and international competitions.'
    }
  ];

  ngOnInit() {
    setTimeout(() => this.observeCards(), 0);
  }

  private observeCards() {
    if (!this.featureCards) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    this.featureCards.forEach(ref => observer.observe(ref.nativeElement));
  }

  getIconPath(icon: string): string {
    const icons: { [key: string]: string } = {
      trophy: 'M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z',
      users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
      calendar: 'M8 2v4M16 2v4M3 10h18M21 8.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.5',
      shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z',
      heart: 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z',
      award: 'M12 15l-2 5 2-1 2 1-2-5M8.21 13.89L7 23l5-3 5 3-1.21-9.11M12 2a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z'
    };
    return icons[icon] || icons['trophy'];
  }
}
