import type { DefaultOptionType } from 'antd/es/select';
import type { TFunction } from 'i18next';

import { Periods } from '../../constants/periods';

export const getPeriodOptions = (t: TFunction): DefaultOptionType[] => [
  {
    value: Periods.TODAY,
    label: t('adminDashboard.periods.today'),
  },
  {
    value: Periods.CURRENT_WEEK,
    label: t('adminDashboard.periods.currentWeek'),
  },
  {
    value: Periods.CURRENT_MONTH,
    label: t('adminDashboard.periods.currentMonth'),
  },
  {
    value: Periods.CURRENT_YEAR,
    label: t('adminDashboard.periods.currentYear'),
  },
];
