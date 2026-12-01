import type { FilterKeys } from '../constants/filter-keys';
import type { TPeriod } from './period';

export type TFilterKey = (typeof FilterKeys)[keyof typeof FilterKeys];

export interface IDashboardFilters {
  [FilterKeys.PERIOD]: TPeriod;
  [FilterKeys.BRANCH]: string | null;
  [FilterKeys.MTU]: string | null;
}

export type THandleDashboardFilterChange = <TKey extends TFilterKey>(
  key: TKey,
  value: IDashboardFilters[TKey],
) => void;
