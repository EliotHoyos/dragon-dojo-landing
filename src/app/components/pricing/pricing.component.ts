import { Component, OnInit, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { PricingPlan } from '../../models';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pricing.component.html',
  styleUrls: ['./pricing.component.scss']
})
export class PricingComponent implements OnInit {
  @ViewChildren('planCard') planCards!: QueryList<ElementRef>;

  plans: PricingPlan[] = [];
  loading = true;
  isYearly = false;

  defaultPlans: PricingPlan[] = [
    {
      id: 1,
      name: 'BASIC',
      price: 49,
      period: 'month',
      features: [
        '2 Classes per week',
        'Access to basic equipment',
        'Locker room access',
        'Group training sessions'
      ],
      isPopular: false,
      buttonText: 'GET STARTED'
    },
    {
      id: 2,
      name: 'PRO',
      price: 99,
      period: 'month',
      features: [
        'Unlimited classes',
        'Full equipment access',
        '2 Personal training sessions',
        'Competition preparation',
        'Nutrition guidance'
      ],
      isPopular: true,
      buttonText: 'GET STARTED'
    },
    {
      id: 3,
      name: 'ELITE',
      price: 149,
      period: 'month',
      features: [
        'Everything in Pro',
        'Unlimited personal training',
        'Nutrition coaching',
        'Priority competition spots',
        'VIP events access'
      ],
      isPopular: false,
      buttonText: 'GET STARTED'
    }
  ];

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadPlans();
  }

  loadPlans() {
    this.apiService.getPricingPlans().subscribe({
      next: (data) => {
        this.plans = data;
        this.loading = false;
        setTimeout(() => this.observeCards(), 0);
      },
      error: () => {
        this.plans = this.defaultPlans;
        this.loading = false;
        setTimeout(() => this.observeCards(), 0);
      }
    });
  }

  private observeCards() {
    if (!this.planCards) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    this.planCards.forEach(ref => observer.observe(ref.nativeElement));
  }

  togglePricing() {
    this.isYearly = !this.isYearly;
  }

  getPrice(plan: PricingPlan): number {
    if (this.isYearly) {
      return Math.round(plan.price * 10);
    }
    return plan.price;
  }

  getPeriod(): string {
    return this.isYearly ? 'year' : 'month';
  }
}
