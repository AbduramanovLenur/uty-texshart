import { WRONG_PASSWORD_STATUS } from '../../constants/e-imzo';
import type { IEImzoVerifyPasswordResponse } from '../../types/e-imzo';

export const isWrongPassword = (response: IEImzoVerifyPasswordResponse): boolean => {
  return response.status === WRONG_PASSWORD_STATUS;
};
