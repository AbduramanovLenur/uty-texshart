import { parseAlias } from './parse-alias';
import { EImzoAliasKeys } from '../../constants/e-imzo';
import type { IEImzoCertificate, ISignData } from '../../types/e-imzo';

export const getSignData = (certificate: IEImzoCertificate): string => {
  const alias = parseAlias(certificate.alias);

  const signData: ISignData = {
    tin: alias[EImzoAliasKeys.TIN],
    pinfl: alias[EImzoAliasKeys.PINFL],
  };

  return JSON.stringify(signData);
};
