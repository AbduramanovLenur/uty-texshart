import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import { mockRegistryChart } from '../model/mock';

import { DashboardBlock } from '@shared/ui';
import { getAxis, getPercent } from '@shared/utils';

import styles from './registry-chart.module.scss';

const RegistryChart: FC = () => {
  const { t } = useTranslation();

  const axis = getAxis(Math.max(0, ...mockRegistryChart.map((item) => item.count)), 6);

  return (
    <DashboardBlock
      title={t('adminDashboard.registryChart.title')}
      description={t('adminDashboard.registryChart.description')}
    >
      <div className={cn(styles['registry-chart'])}>
        <div className={cn(styles['registry-chart__y-axis'])}>
          {axis.ticks.map((tick) => (
            <span key={tick} className={cn(styles['registry-chart__y-tick'])}>
              {tick}
            </span>
          ))}
        </div>
        <div className={cn(styles['registry-chart__plot'])}>
          {axis.ticks.map((tick) => (
            <span
              key={tick}
              className={cn(styles['registry-chart__grid-line'])}
              style={{ bottom: `${getPercent(tick, axis.max)}%` }}
            />
          ))}
          <ul className={cn(styles['registry-chart__bars'])}>
            {mockRegistryChart.map((item) => (
              <li key={item.month} className={cn(styles['registry-chart__bar-wrapper'])}>
                <span
                  className={cn(styles['registry-chart__bar'])}
                  style={{ height: `${getPercent(item.count, axis.max)}%` }}
                />
              </li>
            ))}
          </ul>
        </div>
        <ul className={cn(styles['registry-chart__x-axis'])}>
          {mockRegistryChart.map((item) => (
            <li key={item.month} className={cn(styles['registry-chart__x-tick'])}>
              {t(`adminDashboard.months.${item.month}`)}
            </li>
          ))}
        </ul>
      </div>
    </DashboardBlock>
  );
};

export default RegistryChart;
