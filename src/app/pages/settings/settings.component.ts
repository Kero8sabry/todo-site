import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService, ColorTheme } from '../../services/theme.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent {
  themeService = inject(ThemeService);
  
  colorThemes: { value: ColorTheme; name: string; emoji: string }[] = [
    { value: 'blue', name: 'Blue', emoji: '🔵' },
    { value: 'green', name: 'Green', emoji: '🟢' },
    { value: 'purple', name: 'Purple', emoji: '🟣' },
    { value: 'orange', name: 'Orange', emoji: '🟠' },
    { value: 'pink', name: 'Pink', emoji: '🩷' }
  ];
  
  get isDarkMode() {
    return this.themeService.isDarkMode();
  }

  get currentColorTheme() {
    return this.themeService.colorTheme();
  }

  toggleDarkMode() {
    this.themeService.toggleTheme();
  }

  setColorTheme(color: ColorTheme) {
    this.themeService.setColorTheme(color);
  }
}

