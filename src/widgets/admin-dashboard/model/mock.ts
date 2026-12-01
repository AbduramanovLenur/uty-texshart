import { Months } from './constants/months';
import type { IRegionChartItem } from './types/region-chart';
import type { IRegionReport } from './types/region-report';
import type { ICommunicationTypeStat } from './types/communication-type';
import type { IRegistryChartItem } from './types/registry-chart';

import type { IOption } from '@shared/types';

export const mockBranchOptions: IOption[] = [
  { value: 'electric', label: 'Elektr tarmoqlari' },
  { value: 'communication', label: 'Aloqa tarmoqlari' },
  { value: 'pipeline', label: 'Quvur tarmoqlari' },
];

export const mockMtuOptions: IOption[] = [
  { value: '1', label: 'Toshkent MTU' },
  { value: '2', label: 'Buxoro MTU' },
  { value: '3', label: 'Qarshi MTU' },
  { value: '4', label: 'Termiz MTU' },
  { value: '5', label: 'Qo‘qon MTU' },
  { value: '6', label: 'Qo‘ng‘irot MTU' },
];

export const mockRegionChart: IRegionChartItem[] = [
  { id: 'all', name: 'Barchasi', values: { inProgress: 40, technicalSpecificationIssued: 32, rejected: 12 } },
  { id: '2', name: 'Buxoro', values: { inProgress: 18, technicalSpecificationIssued: 31, rejected: 12 } },
  { id: '5', name: 'Qo‘qon', values: { inProgress: 25, technicalSpecificationIssued: 20, rejected: 24 } },
  { id: '3', name: 'Qarshi', values: { inProgress: 41, technicalSpecificationIssued: 24, rejected: 17 } },
  { id: '4', name: 'Termiz', values: { inProgress: 23, technicalSpecificationIssued: 32, rejected: 12 } },
  { id: '7', name: 'Urganch', values: { inProgress: 23, technicalSpecificationIssued: 14, rejected: 12 } },
  { id: '1', name: 'Toshkent', values: { inProgress: 40, technicalSpecificationIssued: 14, rejected: 12 } },
];

export const mockRegionReport: IRegionReport[] = [
  { id: '1', name: 'Toshkent MTU', totalApplications: 3462, underReview: 312, rejected: 78, technicalSpecificationsIssued: 126, inConstruction: 78, communications: 344 },
  { id: '2', name: 'Buxoro MTU', totalApplications: 7888, underReview: 65, rejected: 3, technicalSpecificationsIssued: 225, inConstruction: 12, communications: 654 },
  { id: '3', name: 'Qarshi MTU', totalApplications: 1666, underReview: 23, rejected: 53, technicalSpecificationsIssued: 288, inConstruction: 68, communications: 666 },
  { id: '4', name: 'Termiz MTU', totalApplications: 2444, underReview: 77, rejected: 24, technicalSpecificationsIssued: 344, inConstruction: 88, communications: 124 },
  { id: '5', name: 'Qo‘qon MTU', totalApplications: 1456, underReview: 72, rejected: 54, technicalSpecificationsIssued: 544, inConstruction: 45, communications: 655 },
  { id: '6', name: 'Qo‘ng‘irot MTU', totalApplications: 6334, underReview: 31, rejected: 33, technicalSpecificationsIssued: 655, inConstruction: 17, communications: 334 },
];

export const mockCommunicationTypes: ICommunicationTypeStat[] = [
  { type: 'electricCommunication', count: 332, color: '#3d8fdc' },
  { type: 'fiberOptic', count: 534, color: '#04bfc4' },
  { type: 'powerSupply', count: 254, color: '#ec7f45' },
  { type: 'waterPipes', count: 238, color: '#cf85ee' },
  { type: 'gasPipeline', count: 154, color: '#7d6cf0' },
  { type: 'other', count: 42, color: '#63cc32' },
];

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
