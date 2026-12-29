import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../core/i18n';
import { DataService } from '../../core/data/data.service';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [CommonModule, TranslatePipe, SectionTitleComponent],
  templateUrl: './resume.component.html',
})
export class ResumeComponent {
  constructor(public data: DataService) {}
}
