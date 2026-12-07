import type { DashboardFilterKeys, TDashboardFilterKey } from '@entities/statistics';
import type { TPeriod } from '@shared/types';

export interface IDashboardFilters {
  [DashboardFilterKeys.PERIOD]: TPeriod;
  [DashboardFilterKeys.BRANCH]: string | null;
  [DashboardFilterKeys.MTU]: string | null;
}

export type THandleDashboardFilterChange = <TKey extends TDashboardFilterKey>(
  key: TKey,
  value: IDashboardFilters[TKey],
) => void;
