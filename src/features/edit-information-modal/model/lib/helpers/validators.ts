import type { RuleObject } from 'antd/es/form';
import type { TFunction } from 'i18next';

import { PHONE_DIGITS_LENGTH } from '../../constants/phone';

export const validatePhone = (t: TFunction) => {
  return (_: RuleObject, value: unknown): Promise<void> => {
    const digits = typeof value === 'string' ? value.replace(/\D/g, '') : '';

    if (!digits) {
      return Promise.reject(new Error(t('editInformationModal.validation.phoneRequired')));
    }

    if (digits.length !== PHONE_DIGITS_LENGTH) {
      return Promise.reject(new Error(t('editInformationModal.validation.phoneInvalid')));
    }

    return Promise.resolve();
  };
};
