import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './theme-toggle.component.html',
  styleUrls: ['./theme-toggle.component.scss']
})
export class ThemeToggleComponent {
  themeService = inject(ThemeService);

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  setLightMode(): void {
    this.themeService.setTheme('light');
  }

  setDarkMode(): void {
    this.themeService.setTheme('dark');
  }

  get isDark(): boolean {
    return this.themeService.currentTheme() === 'dark';
  }
}
