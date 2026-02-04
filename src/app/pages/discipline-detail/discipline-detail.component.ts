import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Discipline } from '../../models';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { ScrollToTopComponent } from '../../components/scroll-to-top/scroll-to-top.component';

@Component({
  selector: 'app-discipline-detail',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    FooterComponent,
    ScrollToTopComponent
  ],
  templateUrl: './discipline-detail.component.html',
  styleUrls: ['./discipline-detail.component.scss']
})
export class DisciplineDetailComponent implements OnInit {
  discipline: Discipline | null = null;
  loading = true;

  benefits = [
    {
      number: '01',
      title: 'GET IN SHAPE!',
      description: 'Fight School has specialized in martial arts since 1986 and has one of the most',
      icon: 'fitness'
    },
    {
      number: '02',
      title: 'DEFEND YOURSELF!',
      description: 'Fight School has specialized in martial arts since 1986 and has one of the most',
      icon: 'shield'
    },
    {
      number: '03',
      title: 'LOSE WEIGHT!',
      description: 'Fight School has specialized in martial arts since 1986 and has one of the most',
      icon: 'weight'
    },
    {
      number: '04',
      title: 'POSSIBLY COMPLETE!',
      description: 'Fight School has specialized in martial arts since 1986 and has one of the most',
      icon: 'complete'
    },
    {
      number: '05',
      title: 'EXPERIENCED TRAINERS!',
      description: 'Fight School has specialized in martial arts since 1986 and has one of the most',
      icon: 'trainer'
    },
    {
      number: '06',
      title: 'FULLY EQUIPPED FACILITY!',
      description: 'Fight School has specialized in martial arts since 1986 and has one of the most',
      icon: 'facility'
    }
  ];

  learnings = [
    {
      title: 'HAND WRAPPING: HOW, WHY + PRACTICAL',
      description: 'Driving is a skill many of us desire but do not possess. The good news here is that anyone who wants to learn driving.'
    },
    {
      title: 'SHADOWBOXING: HOW WHY + PRACTICAL',
      description: 'Driving is a skill many of us desire but do not possess. The good news here is that anyone who wants to learn driving.'
    },
    {
      title: 'HOW TO STRUCTURE AN EFFECTIVE BOXING SPECIFIC',
      description: 'Driving is a skill many of us desire but do not possess. The good news here is that anyone who wants to learn driving.'
    },
    {
      title: 'HOW & WHY PRACTICAL, INCLUDING HOW TO USE',
      description: 'Driving is a skill many of us desire but do not possess. The good news here is that anyone who wants to learn driving.'
    },
    {
      title: 'LEARN HOW TO TEACH BOXING FUNDAMENTALS',
      description: 'Driving is a skill many of us desire but do not possess. The good news here is that anyone who wants to learn driving.'
    },
    {
      title: 'LEARN HOW TO BUILD RELATIONSHIPS',
      description: 'Driving is a skill many of us desire but do not possess. The good news here is that anyone who wants to learn driving.'
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadDiscipline(id);
  }

  loadDiscipline(id: number) {
    this.apiService.getDisciplines().subscribe({
      next: (disciplines) => {
        this.discipline = disciplines.find(d => d.id === id) || null;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.router.navigate(['/']);
      }
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
