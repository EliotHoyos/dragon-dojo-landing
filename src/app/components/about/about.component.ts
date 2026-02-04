import { Component, OnInit, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {
  @ViewChildren('featureCard') featureCards!: QueryList<ElementRef>;

  features: Feature[] = [
    {
      icon: 'shield',
      title: 'EXPERT MASTERS',
      description: 'Learn from certified black belt instructors with decades of experience in traditional and modern martial arts.'
    },
    {
      icon: 'dumbbell',
      title: 'CARDIO & STRENGTH',
      description: 'Build endurance, power, and flexibility through our comprehensive fitness programs designed for fighters.'
    },
    {
      icon: 'trophy',
      title: 'COMPETITION READY',
      description: 'Train to compete at local, national, and international tournaments with our competition preparation programs.'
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
      shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
      dumbbell: 'M6.5 6.5h11M6 12h12M6.5 17.5h11M4 6.5v11M20 6.5v11M2 9v6M22 9v6',
      trophy: 'M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 22V9M14 22V9M8 5h8v4a4 4 0 0 1-8 0V5z'
    };
    return icons[icon] || '';
  }
}
