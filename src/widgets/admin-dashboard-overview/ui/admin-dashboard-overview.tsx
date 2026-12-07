import { useState, type FC } from 'react';
import { Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import AdminDashboardFilters from './admin-dashboard-filters';
import AdminDashboardStatistics from './admin-dashboard-statistics';
import type { IDashboardFilters, THandleDashboardFilterChange } from '../model/types/filter';

import { DashboardFilterKeys } from '@entities/statistics';
import { Periods } from '@shared/config';

const { Title } = Typography;

interface IProps {
  title: string;
}

const AdminDashboardOverview: FC<IProps> = ({ title }) => {
  const { t } = useTranslation();
  const [filters, setFilters] = useState<IDashboardFilters>({
    [DashboardFilterKeys.PERIOD]: Periods.CURRENT_MONTH,
    [DashboardFilterKeys.BRANCH]: null,
    [DashboardFilterKeys.MTU]: null,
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
          {t(title)}
        </Title>
        <AdminDashboardFilters
          filters={filters}
          onFilterChange={handleFilterChange}
        />
      </div>
      <AdminDashboardStatistics filters={filters} />
    </>
  );
};

export default AdminDashboardOverview;
