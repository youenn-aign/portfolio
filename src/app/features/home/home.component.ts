import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../core/i18n';
import { DataService } from '../../core/data/data.service';
import { ProjectCardComponent } from '../../shared/components/project-card/project-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, TranslatePipe, ProjectCardComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  constructor(public data: DataService) {}
}
