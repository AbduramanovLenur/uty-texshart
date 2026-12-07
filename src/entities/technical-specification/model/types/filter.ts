import type { TechnicalSpecificationFilterKeys } from '../constants/filter-keys';

export type TTechnicalSpecificationFilterKey =
  (typeof TechnicalSpecificationFilterKeys)[keyof typeof TechnicalSpecificationFilterKeys];
