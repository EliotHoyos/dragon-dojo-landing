import { Component, OnInit, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Event {
  id: number;
  category: string;
  date: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.scss']
})
export class EventsComponent implements OnInit {
  @ViewChildren('eventCard') eventCards!: QueryList<ElementRef>;

  events: Event[] = [
    {
      id: 1,
      category: 'Event',
      date: '15 March 2025',
      title: 'NATIONAL KARATE CHAMPIONSHIP 2025',
      description: 'Join us for the biggest karate championship of the year with participants from all over the country.'
    },
    {
      id: 2,
      category: 'Event',
      date: '22 April 2025',
      title: 'KIDS MARTIAL ARTS SUMMER CAMP',
      description: 'A fun-filled summer camp for kids to learn martial arts, discipline, and make new friends.'
    },
    {
      id: 3,
      category: 'Workshop',
      date: '10 May 2025',
      title: 'SELF-DEFENSE WORKSHOP FOR WOMEN',
      description: 'Empowering women with practical self-defense techniques and awareness training.'
    }
  ];

  ngOnInit() {
    setTimeout(() => this.observeCards(), 0);
  }

  private observeCards() {
    if (!this.eventCards) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    this.eventCards.forEach(ref => observer.observe(ref.nativeElement));
  }
}
