import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '../../core/i18n';

import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe, SectionTitleComponent],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  readonly submitting = signal(false);
  readonly submitted = signal(false);
  readonly form = signal<ContactForm>({ name: '', email: '', message: '' });

  onSubmit(event: Event) {
    event.preventDefault();
    if (this.submitting()) return;
    this.submitting.set(true);

    // Simule un envoi vers un backend (à remplacer par un appel HTTP réel)
    setTimeout(() => {
      this.submitting.set(false);
      this.submitted.set(true);
      this.form.set({ name: '', email: '', message: '' });
    }, 1000);
  }
}
