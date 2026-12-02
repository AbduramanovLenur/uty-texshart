import type { IEImzoCertificate } from './e-imzo';

export type TCertificateType = 'legalEntity' | 'individual';

export interface ICertificateOption {
  value: string;
  label: string;
  director?: string;
  pinfl: string;
  type: TCertificateType;
  certificate?: string;
  validityPeriod: string;
  disabled?: boolean;
  eImzoCertificate: IEImzoCertificate;
}
