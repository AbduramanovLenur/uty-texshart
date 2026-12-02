import 'dayjs/locale/ru';
import 'dayjs/locale/uz';
import 'dayjs/locale/uz-latn';

import ruRU from 'antd/es/locale/ru_RU';

import { uzCyrlLocale } from './antd-uz-cyrl-locale';
import { uzLatnLocale } from './antd-uz-latn-locale';

export const antdLocales: Record<string, typeof ruRU> = {
  uz: uzLatnLocale,
  'uz-Cyrl': uzCyrlLocale,
  ru: ruRU,
};
