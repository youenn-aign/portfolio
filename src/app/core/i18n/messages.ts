import { fr } from './fr';
import { en } from './en';

export type Lang = 'fr' | 'en';

export { fr };
export { en };

export const messages: Record<Lang, Record<string, string>> = {
  fr,
  en,
};
