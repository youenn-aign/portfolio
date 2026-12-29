import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/data/data.service';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { ProjectCardComponent } from '../../shared/components/project-card/project-card.component';
@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, SectionTitleComponent, ProjectCardComponent],
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  constructor(public data: DataService) {}
}
