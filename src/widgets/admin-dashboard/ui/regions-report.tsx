import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Table } from 'antd';
import cn from 'classnames';

import DashboardBlock from './dashboard-block';
import { useGetColumns } from './regions-report-columns';
import { mockRegionReport } from '../model/mock';
import type { IRegionReport } from '../model/types/region-report';

import styles from './regions-report.module.scss';

const RegionsReport: FC = () => {
  const { t } = useTranslation();
  const columns = useGetColumns();

  return (
    <DashboardBlock
      title={t('adminDashboard.regionsReport.title')}
      description={t('adminDashboard.regionsReport.description')}
    >
      <div className={cn(styles['regions-report'], 'table-wrapper')}>
        <div className={cn('table-wrapper-body', 'scrollbar')}>
          <Table<IRegionReport>
            rowKey='id'
            classNames={{
              root: cn('table'),
              header: {
                cell: cn('table-header-cell'),
              },
              body: {
                row: cn('table-body-row'),
              },
            }}
            dataSource={mockRegionReport}
            columns={columns}
            pagination={false}
            scroll={{ x: 'max-content' }}
          />
        </div>
      </div>
    </DashboardBlock>
  );
};

export default RegionsReport;
