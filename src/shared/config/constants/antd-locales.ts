import 'dayjs/locale/ru';
import 'dayjs/locale/uz';
import 'dayjs/locale/uz-latn';

import uzUZ from 'antd/es/locale/uz_UZ';
import ruRU from 'antd/es/locale/ru_RU';

import { uzCyrlLocale } from './antd-uz-cyrl-locale';

export const antdLocales: Record<string, typeof uzUZ> = {
  uz: {
    ...uzUZ,
    DatePicker: {
      ...uzUZ.DatePicker!,
      lang: { ...uzUZ.DatePicker!.lang, locale: 'uz-latn' },
    },
    Calendar: {
      ...uzUZ.Calendar!,
      lang: { ...uzUZ.Calendar!.lang, locale: 'uz-latn' },
    },
  },
  'uz-Cyrl': uzCyrlLocale,
  ru: ruRU,
};
