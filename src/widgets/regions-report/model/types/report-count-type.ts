import type { ReportCountTypes } from '../constants/report-count-types';

export type TReportCountType = (typeof ReportCountTypes)[keyof typeof ReportCountTypes];
