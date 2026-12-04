import editorial from './nearby-editorial.json';
import type { Locale } from '@/i18n/routing';
import type { Localized } from './nearby-places';

type VisitCopy = {
  scene: Localized;
  photography: Localized;
  hours: Localized;
  price: Localized;
  stay: Localized;
  source: string;
  stages: Record<Locale, string[]>;
  summary?: Localized;
  note?: Localized;
  heroAccess?: Localized;
  metro?: string;
  landmarks?: string[];
};

export const nearbyCopy: Record<string, VisitCopy> = editorial;
