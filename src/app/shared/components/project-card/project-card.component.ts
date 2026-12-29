import { Component, input } from '@angular/core';
import { TranslatePipe } from '../../../core/i18n';
import { CommonModule } from '@angular/common';
import { BadgeComponent } from '../badge/badge.component';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule, BadgeComponent, TranslatePipe],
  templateUrl: './project-card.component.html',
})
export class ProjectCardComponent {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly image = input.required<string>();
  readonly year = input.required<number | string>();
  readonly technologies = input<string[]>([]);
  readonly githubUrl = input<string>();
  readonly demoUrl = input<string>();
}
