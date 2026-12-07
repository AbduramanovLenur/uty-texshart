import type { Months } from '../constants/months';

export type TMonth = (typeof Months)[keyof typeof Months];

export interface IRegistryChartItem {
  month: TMonth;
  count: number;
}
