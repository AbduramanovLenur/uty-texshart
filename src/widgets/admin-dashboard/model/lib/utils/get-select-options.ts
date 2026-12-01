import type { DefaultOptionType } from 'antd/es/select';

import { ALL_OPTION_VALUE } from '../../constants/default-values';

import type { IOption } from '@shared/types';

export const getSelectOptions = (allLabel: string, options: IOption[]): DefaultOptionType[] => [
  {
    value: ALL_OPTION_VALUE,
    label: allLabel,
  },
  ...options,
];
