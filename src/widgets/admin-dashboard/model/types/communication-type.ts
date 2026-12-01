export interface ICommunicationTypeStat {
  type: string;
  count: number;
  color: string;
}

export interface IPoint {
  x: number;
  y: number;
}

export interface IDonutSegment extends ICommunicationTypeStat {
  dashArray: string;
  dashOffset: number;
  label: IPoint;
}

export interface IDonutChart {
  segments: IDonutSegment[];
  seam: IDonutSegment | null;
}
