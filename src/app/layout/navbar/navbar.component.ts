import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '../../core/i18n';
import { TranslateService } from '../../core/i18n/translate.service';
import type { Lang } from '../../core/i18n/messages';
import { ThemeService } from '../../core/theme/theme.service';

interface NavLink {
  path: string;
  label: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, TranslatePipe],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  readonly theme = inject(ThemeService);
  readonly translate = inject(TranslateService);

  readonly links: NavLink[] = [
    { path: 'about', label: 'nav.about' },
    { path: 'skills', label: 'nav.skills' },
    { path: 'resume', label: 'nav.resume' },
    { path: 'projects', label: 'nav.projects' },
    { path: 'contact', label: 'nav.contact' },
  ];

  readonly menuOpen = signal(false);

  setLang(lang: Lang) {
    this.translate.setLang(lang);
  }

  toggleMenu() {
    this.menuOpen.update((open) => !open);
  }

  closeMenu() {
    this.menuOpen.set(false);
  }
}