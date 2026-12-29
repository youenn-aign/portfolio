import { Injectable, signal, effect } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';
import type { Lang } from './messages';
import { messages } from './messages';

const DEFAULT_LANG: Lang = 'fr';

@Injectable({ providedIn: 'root' })
export class TranslateService {
  private readonly document = inject(DOCUMENT);
  readonly lang = signal<Lang>(DEFAULT_LANG);
  private readonly isBrowser = typeof window !== 'undefined';

  constructor() {
    if (this.isBrowser) {
      const stored = localStorage.getItem('portfolio-lang') as Lang | null;
      if (stored && (stored === 'fr' || stored === 'en')) {
        this.lang.set(stored);
      }
    }

    effect(() => {
      this.document.documentElement.lang = this.lang();
      if (this.isBrowser) {
        localStorage.setItem('portfolio-lang', this.lang());
      }
    });
  }

  setLang(lang: Lang) {
    this.lang.set(lang);
  }

  translate(key: string, params?: Record<string, string | number>): string {
    const translation = messages[this.lang()][key];
    if (!translation) return key;

    let result = translation;
    if (params) {
      for (const [param, value] of Object.entries(params)) {
        result = result.replace(new RegExp(`{{${param}}}`, 'g'), String(value));
      }
    }
    return result;
  }
}
