import { useMutation } from '@tanstack/react-query';
import { App } from 'antd';
import { useTranslation } from 'react-i18next';

import { api } from '../../api/api';
import { EImzoErrors, MAX_PASSWORD_ATTEMPTS } from '../constants/e-imzo';
import { getSignData } from '../lib/utils/get-sign-data';
import { isWrongPassword } from '../lib/utils/is-wrong-password';
import { toBase64 } from '../lib/utils/to-base64';
import type { IEImzoCertificate, IEImzoPkcs7Response } from '../types/e-imzo';

export const useSignCertificate = () => {
  const { t } = useTranslation();
  const { message } = App.useApp();

  return useMutation<IEImzoPkcs7Response | null, Error, IEImzoCertificate>({
    mutationFn: async (certificate) => {
      const { keyId } = await api.loadKey(certificate);

      let isPasswordVerified = false;

      for (let attempt = 1; attempt <= MAX_PASSWORD_ATTEMPTS && !isPasswordVerified; attempt++) {
        const response = await api.verifyPassword(keyId);

        isPasswordVerified = response.success;

        if (isPasswordVerified) break;

        if (!isWrongPassword(response)) return null;

        if (attempt < MAX_PASSWORD_ATTEMPTS) {
          message.error(t('authentication.eImzo.wrongPassword'));
        }
      }

      if (!isPasswordVerified) {
        throw new Error(EImzoErrors.ATTEMPTS_EXCEEDED);
      }

      return api.createPkcs7(toBase64(getSignData(certificate)), keyId);
    },
    onError: (error) => {
      message.error(t(error.message));
    },
  });
};
