import { ALL_OPTION_VALUE } from '../../constants/default-values';

export const getNullableValue = (value: string): string | null => {
  return value === ALL_OPTION_VALUE ? null : value;
};
