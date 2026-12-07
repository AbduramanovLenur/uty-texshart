import { ReportCountTypes } from '../constants/report-count-types';
import type { TReportCountType } from '../types/report-count-type';

import type { IStatusTagConfig } from '@shared/types';

export const statusTagConfig: Record<TReportCountType, IStatusTagConfig> = {
  [ReportCountTypes.TOTAL_APPLICATIONS]: {
    bg: 'var(--ant-geekblue-1)',
    color: 'var(--ant-geekblue-7)',
    borderColor: 'var(--ant-geekblue-3)',
    labelKey: 'adminDashboard.regionsReport.columns.totalApplications',
  },
  [ReportCountTypes.UNDER_REVIEW]: {
    bg: 'var(--ant-cyan-1)',
    color: 'var(--ant-cyan-7)',
    borderColor: 'var(--ant-cyan-3)',
    labelKey: 'adminDashboard.regionsReport.columns.underReview',
  },
  [ReportCountTypes.REJECTED]: {
    bg: 'var(--ant-volcano-1)',
    color: 'var(--ant-volcano-7)',
    borderColor: 'var(--ant-volcano-3)',
    labelKey: 'adminDashboard.regionsReport.columns.rejected',
  },
  [ReportCountTypes.TECHNICAL_SPECIFICATIONS_ISSUED]: {
    bg: 'var(--ant-purple-1)',
    color: 'var(--ant-purple-7)',
    borderColor: 'var(--ant-purple-3)',
    labelKey: 'adminDashboard.regionsReport.columns.technicalSpecificationsIssued',
  },
  [ReportCountTypes.IN_CONSTRUCTION]: {
    bg: 'var(--ant-green-1)',
    color: 'var(--ant-green-7)',
    borderColor: 'var(--ant-green-3)',
    labelKey: 'adminDashboard.regionsReport.columns.inConstruction',
  },
  [ReportCountTypes.COMMUNICATIONS]: {
    bg: 'var(--ant-cyan-1)',
    color: 'var(--ant-cyan-7)',
    borderColor: 'var(--ant-cyan-3)',
    labelKey: 'adminDashboard.regionsReport.columns.communications',
  },
} as const;
