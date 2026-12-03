import type { RuleObject } from 'antd/es/form';
import type { TFunction } from 'i18next';

import { isValidCoords } from '../utils/is-valid-coords';

export const validateCoordinates = (t: TFunction) => {
  return (_: RuleObject, value: unknown): Promise<void> => {
    if (!isValidCoords(value)) {
      return Promise.reject(new Error(t('map.coordinatesRequired')));
    }

    return Promise.resolve();
  };
};
