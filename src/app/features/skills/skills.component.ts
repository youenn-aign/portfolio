import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../core/i18n';
import { DataService } from '../../core/data/data.service';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { SkillCardComponent } from '../../shared/components/skill-card/skill-card.component';
import type { Skill } from '../../core/data/skills';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, TranslatePipe, SectionTitleComponent, SkillCardComponent],
  templateUrl: './skills.component.html',
})
export class SkillsComponent {
  categories: Skill['category'][] = ['langage', 'framework', 'outils', 'base-de-donnees'];

  constructor(public data: DataService) {}

  skillsByCategory = computed(() =>
    this.categories.map((category) => ({
      category,
      skills: this.data.getSkillsByCategory(category),
    }))
  );

  categoryColor(category: Skill['category']): string {
    const colors: Record<string, string> = {
      langage: 'bg-blue-500',
      framework: 'bg-purple-500',
      outils: 'bg-green-500',
      'base-de-donnees': 'bg-orange-500',
    };
    return colors[category] ?? 'bg-gray-500';
  }

  categoryLabel(category: Skill['category']): string {
    const labels: Record<string, string> = {
      langage: 'skills.langages',
      framework: 'skills.frameworks',
      outils: 'skills.outils',
      'base-de-donnees': 'skills.bases_de_donnees',
    };
    return labels[category] ?? category;
  }
}
