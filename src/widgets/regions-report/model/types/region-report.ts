export interface IRegionReport {
  id: string;
  name: string;
  totalApplications: number;
  underReview: number;
  rejected: number;
  technicalSpecificationsIssued: number;
  inConstruction: number;
  communications: number;
}
