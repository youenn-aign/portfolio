import { Component } from '@angular/core';

@Component({
  selector: 'app-section',
  standalone: true,
  template: `
    <section class="py-24 px-4 max-w-7xl mx-auto">
      <ng-content />
    </section>
  `,
  styles: [`
    :host { display: block; }
  `],
})
export class SectionComponent {}
