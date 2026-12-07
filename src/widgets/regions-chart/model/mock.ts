import type { IRegionChartItem } from './types/region-chart';

export const mockRegionChart: IRegionChartItem[] = [
  { id: 'all', name: 'Barchasi', values: { inProgress: 40, technicalSpecificationIssued: 32, rejected: 12 } },
  { id: '2', name: 'Buxoro', values: { inProgress: 18, technicalSpecificationIssued: 31, rejected: 12 } },
  { id: '5', name: 'Qo‘qon', values: { inProgress: 25, technicalSpecificationIssued: 20, rejected: 24 } },
  { id: '3', name: 'Qarshi', values: { inProgress: 41, technicalSpecificationIssued: 24, rejected: 17 } },
  { id: '4', name: 'Termiz', values: { inProgress: 23, technicalSpecificationIssued: 32, rejected: 12 } },
  { id: '7', name: 'Urganch', values: { inProgress: 23, technicalSpecificationIssued: 14, rejected: 12 } },
  { id: '1', name: 'Toshkent', values: { inProgress: 40, technicalSpecificationIssued: 14, rejected: 12 } },
];
