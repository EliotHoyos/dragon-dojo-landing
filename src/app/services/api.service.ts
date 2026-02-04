import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Discipline, Trainer, PricingPlan } from '../models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  private disciplines: Discipline[] = [
    { id: 1, name: 'KARATE', description: 'Traditional Japanese martial art focusing on striking techniques', icon: 'karate' },
    { id: 2, name: 'JUDO', description: 'Japanese martial art focusing on throws and grappling', icon: 'judo' },
    { id: 3, name: 'TAEKWONDO', description: 'Korean martial art known for head-height kicks and spinning kicks', icon: 'taekwondo' },
    { id: 4, name: 'KICK BOXING', description: 'Stand-up combat sport combining punches and kicks', icon: 'kickboxing' },
    { id: 5, name: 'MIXED MARTIAL ARTS', description: 'Full-contact combat sport combining various fighting techniques', icon: 'mma' },
    { id: 6, name: 'WRESTLING', description: 'Ancient grappling combat sport focusing on takedowns', icon: 'wrestling' },
    { id: 7, name: 'TAICHI', description: 'Chinese martial art focusing on meditation and slow movements', icon: 'taichi' },
    { id: 8, name: 'KUBODO', description: 'Traditional Okinawan weapon-based martial art', icon: 'kubodo' }
  ];

  private pricingPlans: PricingPlan[] = [
    {
      id: 1,
      name: 'BASIC',
      price: 49,
      period: 'month',
      features: ['2 Classes per week', 'Basic equipment access', 'Locker room access', 'Group training'],
      isPopular: false,
      buttonText: 'GET STARTED'
    },
    {
      id: 2,
      name: 'PRO',
      price: 99,
      period: 'month',
      features: ['Unlimited classes', 'Full equipment access', '2 Personal sessions', 'Competition prep', 'Nutrition guidance'],
      isPopular: true,
      buttonText: 'GET STARTED'
    },
    {
      id: 3,
      name: 'ELITE',
      price: 149,
      period: 'month',
      features: ['Everything in Pro', 'Unlimited personal training', 'Nutrition coaching', 'Priority spots', 'VIP events'],
      isPopular: false,
      buttonText: 'GET STARTED'
    }
  ];

  getDisciplines(): Observable<Discipline[]> {
    return of(this.disciplines);
  }

  getTrainers(): Observable<Trainer[]> {
    return this.http.get<Trainer[]>(`${this.apiUrl}/instructors`);
  }

  getPricingPlans(): Observable<PricingPlan[]> {
    return of(this.pricingPlans);
  }

  subscribeNewsletter(email: string): Observable<{ success: boolean }> {
    console.log('Newsletter subscription:', email);
    return of({ success: true });
  }
}
