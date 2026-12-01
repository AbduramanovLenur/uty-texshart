import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import DashboardBlock from './dashboard-block';
import { RegionChartSeries } from '../model/constants/region-chart-series';
import { getAxis } from '../model/lib/utils/get-axis';
import { getPercent } from '../model/lib/utils/get-percent';
import { mockRegionChart } from '../model/mock';

import styles from './regions-chart.module.scss';

const RegionsChart: FC = () => {
  const { t } = useTranslation();

  const series = Object.values(RegionChartSeries);
  const totals = mockRegionChart.map((item) => series.reduce((sum, key) => sum + item.values[key], 0));
  const axis = getAxis(Math.max(0, ...totals), 4);

  const legend = (
    <ul className={cn(styles['regions-chart__legend'])}>
      {series.map((key) => (
        <li
          key={key}
          className={cn(
            styles['regions-chart__legend-item'],
            styles[`regions-chart__legend-item--${key}`],
          )}
        >
          <div className={cn(styles['regions-chart__legend-value'])}>
            {t(`adminDashboard.regionsChart.series.${key}`)}
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <DashboardBlock title={t('adminDashboard.regionsChart.title')} legend={legend}>
      <div className={cn(styles['regions-chart'])}>
        <div className={cn(styles['regions-chart__body'])}>
          <div className={cn(styles['regions-chart__grid'])}>
            {axis.ticks.map((tick) => (
              <span
                key={tick}
                className={cn(styles['regions-chart__grid-line'])}
                style={{ left: `${getPercent(tick, axis.max)}%` }}
              />
            ))}
          </div>
          <ul className={cn(styles['regions-chart__rows'])}>
            {mockRegionChart.map((item) => (
              <li key={item.id} className={cn(styles['regions-chart__row'])}>
                <div className={cn(styles['regions-chart__row-content'])}>
                  <div className={cn(styles['regions-chart__label'])}>{item.name}</div>
                  <div className={cn(styles['regions-chart__track'])}>
                    {series.map((key) => (
                      <span
                        key={key}
                        className={cn(
                          styles['regions-chart__segment'],
                          styles[`regions-chart__segment--${key}`],
                        )}
                        style={{ width: `${getPercent(item.values[key], axis.max)}%` }}
                      />
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className={cn(styles['regions-chart__axis'])}>
          {axis.ticks.map((tick) => (
            <span
              key={tick}
              className={cn(styles['regions-chart__tick'])}
              style={{ left: `${getPercent(tick, axis.max)}%` }}
            >
              {tick}
            </span>
          ))}
        </div>
      </div>
    </DashboardBlock>
  );
};

export default RegionsChart;
