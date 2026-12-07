import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Select } from 'antd';
import cn from 'classnames';

import { ALL_OPTION_VALUE } from '../model/constants/default-values';
import { getPeriodOptions } from '../model/lib/utils/get-period-options';
import { getSelectOptions } from '../model/lib/utils/get-select-options';
import { getNullableValue } from '../model/lib/utils/get-nullable-value';
import { mockBranchOptions, mockMtuOptions } from '../model/mock';
import type { IDashboardFilters, THandleDashboardFilterChange } from '../model/types/filter';

import { DashboardFilterKeys } from '@entities/statistics';
import type { TPeriod } from '@shared/types';
import { IconDownArrow } from '@shared/assets';

import styles from './admin-dashboard-filters.module.scss';

interface IProps {
  filters: IDashboardFilters;
  onFilterChange: THandleDashboardFilterChange;
  className?: string;
}

const AdminDashboardFilters: FC<IProps> = ({ filters, onFilterChange, className }) => {
  const { t } = useTranslation();

  const periodOptions = getPeriodOptions(t);
  const branchSelectOptions = getSelectOptions(t('adminDashboard.filters.allBranches'), mockBranchOptions);
  const mtuSelectOptions = getSelectOptions(t('adminDashboard.filters.allMtu'), mockMtuOptions);

  const handlePeriodChange = (value: TPeriod) => {
    onFilterChange(DashboardFilterKeys.PERIOD, value);
  };

  const handleBranchChange = (value: string) => {
    onFilterChange(DashboardFilterKeys.BRANCH, getNullableValue(value));
  };

  const handleMtuChange = (value: string) => {
    onFilterChange(DashboardFilterKeys.MTU, getNullableValue(value));
  };

  return (
    <div className={cn(styles['admin-dashboard-filters'], className)}>
      <Select
        className={cn(
          styles['admin-dashboard-filters__select'],
          styles['admin-dashboard-filters__select--period'],
        )}
        value={filters[DashboardFilterKeys.PERIOD]}
        onChange={handlePeriodChange}
        suffixIcon={<IconDownArrow />}
        options={periodOptions}
        size='large'
      />
      <Select
        className={cn(
          styles['admin-dashboard-filters__select'],
          styles['admin-dashboard-filters__select--branch'],
        )}
        value={filters[DashboardFilterKeys.BRANCH] ?? ALL_OPTION_VALUE}
        onChange={handleBranchChange}
        suffixIcon={<IconDownArrow />}
        options={branchSelectOptions}
        size='large'
      />
      <Select
        className={cn(
          styles['admin-dashboard-filters__select'],
          styles['admin-dashboard-filters__select--mtu'],
        )}
        value={filters[DashboardFilterKeys.MTU] ?? ALL_OPTION_VALUE}
        onChange={handleMtuChange}
        suffixIcon={<IconDownArrow />}
        options={mtuSelectOptions}
        size='large'
      />
    </div>
  );
};

export default AdminDashboardFilters;
