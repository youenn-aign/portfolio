import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge.component.html',
})
export class BadgeComponent {
  readonly label = input.required<string>();
  readonly variant = input<'default' | 'tech' | 'accent'>('default');

  variantClass(): string {
    const classes: Record<string, string> = {
      default: 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300',
      tech: 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300',
      accent: 'bg-pink-100 dark:bg-pink-900 text-pink-700 dark:text-pink-300',
    };
    const key = this.variant();
    return classes[key] ?? classes['default'];
  }
}
