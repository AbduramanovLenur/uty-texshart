import type { DashboardFilterKeys } from '../constants/filter-keys';

export type TDashboardFilterKey =
  (typeof DashboardFilterKeys)[keyof typeof DashboardFilterKeys];
