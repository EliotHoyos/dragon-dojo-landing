import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, ThemeToggleComponent],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  isScrolled = false;
  isMobileMenuOpen = false;

  navLinks = [
    { label: 'HOME', href: '#home', active: true },
    { label: 'ABOUT', href: '#about', active: false },
    { label: 'CLASSES', href: '#classes', active: false },
    { label: 'TRAINERS', href: '#trainers', active: false },
    { label: 'PRICING', href: '#pricing', active: false },
    { label: 'CONTACT', href: '#contact', active: false }
  ];

  private readonly sectionIds = ['home', 'about', 'classes', 'trainers', 'pricing', 'events', 'contact'];

  @HostListener('window:scroll')
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
    this.updateActiveLink();
  }

  private updateActiveLink() {
    const scrollY = window.scrollY + 120;
    let activeId = 'home';

    for (const id of this.sectionIds) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY) {
        activeId = id;
      }
    }

    for (const link of this.navLinks) {
      link.active = link.href === '#' + activeId;
    }
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
  }

  scrollTo(event: Event, href: string) {
    event.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    this.closeMobileMenu();
  }
}
