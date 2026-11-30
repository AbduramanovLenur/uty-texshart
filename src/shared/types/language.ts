import type { languages } from '@shared/config';

export type TLanguage = (typeof languages)[number];

export interface ILanguageOption {
  label: string;
  value: TLanguage;
}
