import { Months } from './constants/months';
import type { IRegistryChartItem } from './types/registry-chart';

export const mockRegistryChart: IRegistryChartItem[] = [
  { month: Months.JAN, count: 5 },
  { month: Months.FEB, count: 8 },
  { month: Months.MAR, count: 14 },
  { month: Months.APR, count: 17 },
  { month: Months.MAY, count: 19 },
  { month: Months.JUN, count: 28 },
  { month: Months.JUL, count: 23 },
  { month: Months.AUG, count: 16 },
  { month: Months.SEP, count: 10 },
  { month: Months.OCT, count: 8 },
  { month: Months.NOV, count: 5 },
  { month: Months.DEC, count: 3 },
];
