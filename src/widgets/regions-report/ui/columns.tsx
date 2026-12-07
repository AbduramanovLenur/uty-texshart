import type { TableProps } from 'antd';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import { ReportCountTypes } from '../model/constants/report-count-types';
import { statusTagConfig } from '../model/config/status-tag';
import type { IRegionReport } from '../model/types/region-report';

import { IncomingApplicationFilterKeys } from '@entities/application';
import { StatusTag } from '@shared/ui';
import { routes } from '@shared/config';
import { formatNumber } from '@shared/utils';
import { IconArrowUpRight } from '@shared/assets';

import styles from './regions-report.module.scss';

export const useGetColumns = (): TableProps<IRegionReport>['columns'] => {
  const { t } = useTranslation();

  return [
    {
      title: t('adminDashboard.regionsReport.columns.name'),
      minWidth: 180,
      render: (_, record) => record.name,
    },
    {
      title: t('adminDashboard.regionsReport.columns.totalApplications'),
      width: 128,
      align: 'center',
      render: (_, record) => (
        <StatusTag
          className={cn(styles['regions-report__count'])}
          status={ReportCountTypes.TOTAL_APPLICATIONS}
          config={statusTagConfig}
        >
          {formatNumber(record.totalApplications)}
        </StatusTag>
      ),
    },
    {
      title: t('adminDashboard.regionsReport.columns.underReview'),
      width: 128,
      align: 'center',
      render: (_, record) => (
        <StatusTag
          className={cn(styles['regions-report__count'])}
          status={ReportCountTypes.UNDER_REVIEW}
          config={statusTagConfig}
        >
          {formatNumber(record.underReview)}
        </StatusTag>
      ),
    },
    {
      title: t('adminDashboard.regionsReport.columns.rejected'),
      width: 128,
      align: 'center',
      render: (_, record) => (
        <StatusTag
          className={cn(styles['regions-report__count'])}
          status={ReportCountTypes.REJECTED}
          config={statusTagConfig}
        >
          {formatNumber(record.rejected)}
        </StatusTag>
      ),
    },
    {
      title: t('adminDashboard.regionsReport.columns.technicalSpecificationsIssued'),
      width: 128,
      align: 'center',
      render: (_, record) => (
        <StatusTag
          className={cn(styles['regions-report__count'])}
          status={ReportCountTypes.TECHNICAL_SPECIFICATIONS_ISSUED}
          config={statusTagConfig}
        >
          {formatNumber(record.technicalSpecificationsIssued)}
        </StatusTag>
      ),
    },
    {
      title: t('adminDashboard.regionsReport.columns.inConstruction'),
      key: 'inConstruction',
      dataIndex: 'inConstruction',
      width: 128,
      align: 'center',
      render: (_, record) => (
        <StatusTag
          className={cn(styles['regions-report__count'])}
          status={ReportCountTypes.IN_CONSTRUCTION}
          config={statusTagConfig}
        >
          {formatNumber(record.inConstruction)}
        </StatusTag>
      ),
    },
    {
      title: t('adminDashboard.regionsReport.columns.communications'),
      width: 128,
      align: 'center',
      render: (_, record) => (
        <div className={cn(styles['regions-report__communications'])}>
          <StatusTag
            className={cn(styles['regions-report__count'])}
            status={ReportCountTypes.COMMUNICATIONS}
            config={statusTagConfig}
          >
            {formatNumber(record.communications)}
          </StatusTag>
          <Link
            className={cn(styles['regions-report__link'])}
            to={{
              pathname: routes.APPLICATIONS,
              search: `?${IncomingApplicationFilterKeys.MTU}=${record.id}`,
            }}
            aria-label={t('adminDashboard.regionsReport.open')}
          >
            <IconArrowUpRight />
          </Link>
        </div>
      ),
    },
  ];
};
