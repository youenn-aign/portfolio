import { Component, input } from '@angular/core';
import { TranslatePipe } from '../../../core/i18n';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-section-title',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './section-title.component.html',
})
export class SectionTitleComponent {
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
}
