import { Injectable, signal, effect } from '@angular/core';

export type ColorTheme = 'blue' | 'green' | 'purple' | 'orange' | 'pink';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_KEY = 'app-theme';
  private readonly COLOR_KEY = 'app-color-theme';
  private readonly DARK_THEME = 'dark';
  private readonly LIGHT_THEME = 'light';

  isDarkMode = signal<boolean>(this.getInitialTheme());
  colorTheme = signal<ColorTheme>(this.getInitialColorTheme());

  constructor() {
    // Apply theme on initialization
    this.applyTheme(this.isDarkMode(), this.colorTheme());

    // Watch for theme changes and persist to localStorage
    effect(() => {
      const isDark = this.isDarkMode();
      const color = this.colorTheme();
      this.applyTheme(isDark, color);
      localStorage.setItem(this.THEME_KEY, isDark ? this.DARK_THEME : this.LIGHT_THEME);
      localStorage.setItem(this.COLOR_KEY, color);
    });
  }

  private getInitialTheme(): boolean {
    // Check localStorage first
    const savedTheme = localStorage.getItem(this.THEME_KEY);
    if (savedTheme) {
      return savedTheme === this.DARK_THEME;
    }
    // Check system preference
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  }

  private getInitialColorTheme(): ColorTheme {
    const savedColor = localStorage.getItem(this.COLOR_KEY);
    if (savedColor && ['blue', 'green', 'purple', 'orange', 'pink'].includes(savedColor)) {
      return savedColor as ColorTheme;
    }
    return 'blue';
  }

  toggleTheme() {
    this.isDarkMode.set(!this.isDarkMode());
  }

  setDarkMode(isDark: boolean) {
    this.isDarkMode.set(isDark);
  }

  setColorTheme(color: ColorTheme) {
    this.colorTheme.set(color);
  }

  private applyTheme(isDark: boolean, color: ColorTheme) {
    if (typeof document !== 'undefined') {
      const html = document.documentElement;
      const body = document.body;
      
      // Remove all theme classes
      html.classList.remove('dark-theme', 'light-theme', 'blue-theme', 'green-theme', 'purple-theme', 'orange-theme', 'pink-theme');
      body.classList.remove('dark-theme', 'light-theme', 'blue-theme', 'green-theme', 'purple-theme', 'orange-theme', 'pink-theme');
      
      // Add new theme classes
      if (isDark) {
        html.classList.add('dark-theme');
        body.classList.add('dark-theme');
      } else {
        html.classList.add('light-theme');
        body.classList.add('light-theme');
      }
      
      html.classList.add(`${color}-theme`);
      body.classList.add(`${color}-theme`);
    }
  }
}
