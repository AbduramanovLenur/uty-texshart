import { parseAlias } from './parse-alias';
import { parseAliasDate } from './parse-alias-date';
import { formatDate } from './format-date';
import { toTitleCase } from './to-title-case';
import { EImzoAliasKeys } from '../../constants/e-imzo';
import type { IEImzoCertificate } from '../../types/e-imzo';
import type { ICertificateOption } from '../../types/certificate-option';

export const getCertificateOption = (certificate: IEImzoCertificate): ICertificateOption => {
  const alias = parseAlias(certificate.alias);

  const fullName = toTitleCase(alias[EImzoAliasKeys.CN] ?? '');
  const organization = alias[EImzoAliasKeys.ORGANIZATION];
  const isLegalEntity = Boolean(alias[EImzoAliasKeys.TIN]);
  const validTo = parseAliasDate(alias[EImzoAliasKeys.VALID_TO] ?? '');

  return {
    value: `${certificate.disk}${certificate.path}/${certificate.name}/${certificate.alias}`,
    label: organization || fullName,
    director: isLegalEntity ? fullName : undefined,
    pinfl: alias[EImzoAliasKeys.PINFL] ?? '',
    type: isLegalEntity ? 'legalEntity' : 'individual',
    certificate: alias[EImzoAliasKeys.SERIAL_NUMBER]?.toUpperCase(),
    validityPeriod: formatDate(validTo),
    disabled: validTo.getTime() < Date.now(),
    eImzoCertificate: certificate,
  };
};
