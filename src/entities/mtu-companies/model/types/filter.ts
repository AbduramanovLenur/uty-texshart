import type { CompanyFilterKeys, MtuFilterKeys } from '../constants/filter-keys';

export type TMtuFilterKey = (typeof MtuFilterKeys)[keyof typeof MtuFilterKeys];

export type TCompanyFilterKey =
  (typeof CompanyFilterKeys)[keyof typeof CompanyFilterKeys];
