import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { AboutComponent } from '../../components/about/about.component';
import { FeaturesComponent } from '../../components/features/features.component';
import { DisciplinesComponent } from '../../components/disciplines/disciplines.component';
import { TrainersComponent } from '../../components/trainers/trainers.component';
import { PricingComponent } from '../../components/pricing/pricing.component';
import { EventsComponent } from '../../components/events/events.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { ScrollToTopComponent } from '../../components/scroll-to-top/scroll-to-top.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    FeaturesComponent,
    DisciplinesComponent,
    TrainersComponent,
    PricingComponent,
    EventsComponent,
    FooterComponent,
    ScrollToTopComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {}
