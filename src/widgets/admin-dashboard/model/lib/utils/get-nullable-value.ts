import { ALL_OPTION_VALUE } from '../../constants/default-values';

/**
 * Значение «Все» в селекте фильтра означает отсутствие фильтра — возвращаем null.
 */
export const getNullableValue = (value: string): string | null => {
  return value === ALL_OPTION_VALUE ? null : value;
};
