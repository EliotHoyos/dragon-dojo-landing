import { Component, OnInit, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Discipline } from '../../models';

@Component({
  selector: 'app-disciplines',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './disciplines.component.html',
  styleUrls: ['./disciplines.component.scss']
})
export class DisciplinesComponent implements OnInit {
  @ViewChildren('disciplineCard') disciplineCards!: QueryList<ElementRef>;

  disciplines: Discipline[] = [];
  loading = true;

  defaultDisciplines: Discipline[] = [
    { id: 1, name: 'KARATE', description: 'Traditional Japanese martial art focusing on striking techniques', icon: 'karate' },
    { id: 2, name: 'JUDO', description: 'Japanese martial art focusing on throws and grappling', icon: 'judo' },
    { id: 3, name: 'TAEKWONDO', description: 'Korean martial art known for head-height kicks and spinning kicks', icon: 'taekwondo' },
    { id: 4, name: 'KICK BOXING', description: 'Stand-up combat sport combining punches and kicks', icon: 'kickboxing' },
    { id: 5, name: 'MIXED MARTIAL ARTS', description: 'Full-contact combat sport combining various fighting techniques', icon: 'mma' },
    { id: 6, name: 'WRESTLING', description: 'Ancient grappling combat sport focusing on takedowns', icon: 'wrestling' },
    { id: 7, name: 'TAICHI', description: 'Chinese martial art focusing on meditation and slow movements', icon: 'taichi' },
    { id: 8, name: 'KUBODO', description: 'Traditional Okinawan weapon-based martial art', icon: 'kubodo' }
  ];

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadDisciplines();
  }

  loadDisciplines() {
    this.apiService.getDisciplines().subscribe({
      next: (data) => {
        this.disciplines = data;
        this.loading = false;
        setTimeout(() => this.observeCards(), 0);
      },
      error: () => {
        this.disciplines = this.defaultDisciplines;
        this.loading = false;
        setTimeout(() => this.observeCards(), 0);
      }
    });
  }

  private observeCards() {
    if (!this.disciplineCards) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    this.disciplineCards.forEach(ref => observer.observe(ref.nativeElement));
  }

  getIconImage(icon: string): string {
    const images: { [key: string]: string } = {
      karate: 'https://api.iconify.design/mdi/karate.svg?width=100',
      judo: 'https://api.iconify.design/mdi/yoga.svg?width=100',
      taekwondo: 'https://api.iconify.design/mdi/meditation.svg?width=100',
      kickboxing: 'https://api.iconify.design/mdi/boxing-glove.svg?width=100',
      mma: 'https://api.iconify.design/mdi/arm-flex.svg?width=100',
      wrestling: 'https://api.iconify.design/mdi/weight-lifter.svg?width=100',
      taichi: 'https://api.iconify.design/mdi/run-fast.svg?width=100',
      kubodo: 'https://api.iconify.design/mdi/ninja.svg?width=100'
    };
    return images[icon] || images['karate'];
  }

  getIconColor(index: number): string {
    const colors = ['#2ecc71', '#f39c12', '#9b59b6', '#3498db', '#e74c3c', '#1abc9c', '#f1c40f', '#e67e22'];
    return colors[index % colors.length];
  }

  goToDetail(id: number): void {
    this.router.navigate(['/discipline', id]);
  }
}
