import { Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from './translate.service';
import { inject } from '@angular/core';

@Pipe({
  name: 't',
  pure: true,
  standalone: true,
})
export class TranslatePipe implements PipeTransform {
  private readonly translate = inject(TranslateService);

  transform(key: string, params?: Record<string, string | number>): string {
    // Lit le signal de langue pour créer une dépendance réactive (pure: true)
    this.translate.lang();
    return this.translate.translate(key, params);
  }
}
