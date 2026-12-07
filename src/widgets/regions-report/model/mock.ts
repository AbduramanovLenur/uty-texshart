import type { IRegionReport } from './types/region-report';

export const mockRegionReport: IRegionReport[] = [
  { id: '1', name: 'Toshkent MTU', totalApplications: 3462, underReview: 312, rejected: 78, technicalSpecificationsIssued: 126, inConstruction: 78, communications: 344 },
  { id: '2', name: 'Buxoro MTU', totalApplications: 7888, underReview: 65, rejected: 3, technicalSpecificationsIssued: 225, inConstruction: 12, communications: 654 },
  { id: '3', name: 'Qarshi MTU', totalApplications: 1666, underReview: 23, rejected: 53, technicalSpecificationsIssued: 288, inConstruction: 68, communications: 666 },
  { id: '4', name: 'Termiz MTU', totalApplications: 2444, underReview: 77, rejected: 24, technicalSpecificationsIssued: 344, inConstruction: 88, communications: 124 },
  { id: '5', name: 'Qo‘qon MTU', totalApplications: 1456, underReview: 72, rejected: 54, technicalSpecificationsIssued: 544, inConstruction: 45, communications: 655 },
  { id: '6', name: 'Qo‘ng‘irot MTU', totalApplications: 6334, underReview: 31, rejected: 33, technicalSpecificationsIssued: 655, inConstruction: 17, communications: 334 },
];
