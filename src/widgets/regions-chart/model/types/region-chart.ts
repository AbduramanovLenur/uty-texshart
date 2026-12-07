import type { RegionChartSeries } from '../constants/region-chart-series';

export type TRegionChartSeries = (typeof RegionChartSeries)[keyof typeof RegionChartSeries];

export interface IRegionChartItem {
  id: string;
  name: string;
  values: Record<TRegionChartSeries, number>;
}
