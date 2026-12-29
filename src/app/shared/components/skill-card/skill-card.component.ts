import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skill-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skill-card.component.html',
})
export class SkillCardComponent {
  readonly name = input.required<string>();
  readonly level = input.required<number>();
}
