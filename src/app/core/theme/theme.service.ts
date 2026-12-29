import { Injectable, effect, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';

const THEME_KEY = 'portfolio-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly dark = signal<boolean>(false);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = typeof window !== 'undefined';

  constructor() {
    if (this.isBrowser) {
      const stored = localStorage.getItem(THEME_KEY);
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
      this.dark.set(stored ? stored === 'dark' : prefersDark.matches);

      effect(() => {
        if (this.dark()) {
          this.document.documentElement.classList.add('dark');
          localStorage.setItem(THEME_KEY, 'dark');
        } else {
          this.document.documentElement.classList.remove('dark');
          localStorage.setItem(THEME_KEY, 'light');
        }
      });

      prefersDark.addEventListener('change', (e) => {
        if (!localStorage.getItem(THEME_KEY)) {
          this.dark.set(e.matches);
        }
      });
    }
  }

  isDark() {
    return this.dark();
  }

  toggle() {
    if (this.isBrowser) {
      this.dark.set(!this.dark());
    }
  }
}
