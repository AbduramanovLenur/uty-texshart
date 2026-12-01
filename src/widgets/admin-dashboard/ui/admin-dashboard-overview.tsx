import { useState, type FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Typography } from 'antd';
import cn from 'classnames';

import AdminDashboardFilters from './admin-dashboard-filters';
import AdminDashboardStatistics from './admin-dashboard-statistics';
import { FilterKeys } from '../model/constants/filter-keys';
import { Periods } from '../model/constants/periods';
import type { IDashboardFilters, THandleDashboardFilterChange } from '../model/types/filter';

import styles from './admin-dashboard.module.scss';

const { Title } = Typography;

const AdminDashboardOverview: FC = () => {
  const { t } = useTranslation();
  const [filters, setFilters] = useState<IDashboardFilters>({
    [FilterKeys.PERIOD]: Periods.CURRENT_MONTH,
    [FilterKeys.BRANCH]: null,
    [FilterKeys.MTU]: null,
  });

  const handleFilterChange: THandleDashboardFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <>
      <div className={cn('section-top')}>
        <Title className={cn('section-title')} level={3}>
          {t('adminDashboard.title')}
        </Title>
        <AdminDashboardFilters
          filters={filters}
          onFilterChange={handleFilterChange}
        />
      </div>
      <div className={cn(styles['admin-dashboard__row'])}>
        <AdminDashboardStatistics filters={filters} />
      </div>
    </>
  );
};

export default AdminDashboardOverview;
