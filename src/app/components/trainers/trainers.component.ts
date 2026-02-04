import { Component, OnInit, OnDestroy, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription, interval } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { ApiService } from '../../services/api.service';
import { Trainer } from '../../models';

@Component({
  selector: 'app-trainers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trainers.component.html',
  styleUrls: ['./trainers.component.scss']
})
export class TrainersComponent implements OnInit, OnDestroy {
  @ViewChildren('trainerCard') trainerCards!: QueryList<ElementRef>;

  trainers: Trainer[] = [];
  loading = true;
  currentSlide = 0;

  private pollingSub: Subscription | null = null;
  private readonly POLLING_INTERVAL = 5000; // 5 segundos

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadTrainers();
    this.startPolling();
  }

  ngOnDestroy() {
    this.pollingSub?.unsubscribe();
  }

  // interval + switchMap: cada tick cancela automáticamente la petición anterior
  private startPolling(): void {
    this.pollingSub = interval(this.POLLING_INTERVAL).pipe(
      switchMap(() => this.apiService.getTrainers())
    ).subscribe({
      next: (data) => {
        const mapped = this.mapTrainers(data);
        if (JSON.stringify(mapped) !== JSON.stringify(this.trainers)) {
          this.trainers = mapped;
          this.currentSlide = 0;
          setTimeout(() => this.observeCards(), 0);
        }
      },
      error: () => {
        // polling silencioso: no hacer nada si falla
      }
    });
  }

  loadTrainers() {
    this.apiService.getTrainers().subscribe({
      next: (data) => {
        this.trainers = this.mapTrainers(data);
        this.loading = false;
        setTimeout(() => this.observeCards(), 0);
      },
      error: (error) => {
        console.error('Error loading trainers:', error);
        this.trainers = [];
        this.loading = false;
      }
    });
  }

  // Mapea solo instructores activos y publicados
  private mapTrainers(data: Trainer[]): Trainer[] {
    if (!data || data.length === 0) return [];

    return data
      .filter(instructor => instructor.status === 'active' && instructor.is_published === true)
      .map(instructor => ({
        id: instructor.id,
        name: `${instructor.name} ${instructor.last_name || ''}`.trim().toUpperCase(),
        role: instructor.belt_level || instructor.specialty,
        specialty: instructor.specialty,
        belt_level: instructor.belt_level,
        imageUrl: instructor.photo
          ? `http://localhost:8080/uploads/${instructor.photo}`
          : '',
        bio: instructor.bio,
        socialLinks: {
          facebook: instructor.social_media_facebook,
          instagram: instructor.social_media_instagram,
          twitter: instructor.social_media_twitter
        }
      }));
  }

  private observeCards() {
    if (!this.trainerCards) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    this.trainerCards.forEach(ref => observer.observe(ref.nativeElement));
  }

  prevSlide() {
    if (this.currentSlide > 0) {
      this.currentSlide--;
    }
  }

  nextSlide() {
    const maxSlides = Math.max(0, this.trainers.length - 4);
    if (this.currentSlide < maxSlides) {
      this.currentSlide++;
    }
  }

  get canGoPrev(): boolean {
    return this.currentSlide > 0;
  }

  get canGoNext(): boolean {
    return this.currentSlide < Math.max(0, this.trainers.length - 4);
  }

  getTwitterUrl(twitter: string | undefined): string {
    if (!twitter) return '#';
    if (twitter.startsWith('http')) return twitter;
    const username = twitter.startsWith('@') ? twitter.slice(1) : twitter;
    return `https://twitter.com/${username}`;
  }
}
