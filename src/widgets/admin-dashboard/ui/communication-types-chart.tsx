import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import DashboardBlock from './dashboard-block';
import {
  DONUT_CENTER,
  DONUT_RADIUS,
  DONUT_SIZE,
  DONUT_STROKE_WIDTH,
} from '../model/constants/donut';
import { getDonutSegments } from '../model/lib/utils/get-donut-segments';
import { mockCommunicationTypes } from '../model/mock';

import { formatNumber } from '@shared/utils';

import styles from './communication-types-chart.module.scss';

const CommunicationTypesChart: FC = () => {
  const { t } = useTranslation();

  const total = mockCommunicationTypes.reduce((sum, item) => sum + item.count, 0);
  const { segments, seam } = getDonutSegments(mockCommunicationTypes);

  return (
    <DashboardBlock
      title={t('adminDashboard.communicationTypes.title')}
      description={t('adminDashboard.communicationTypes.description')}
    >
      <div className={cn(styles['communication-types-chart'])}>
        <div className={cn(styles['communication-types-chart__donut'])}>
          <svg
            className={cn(styles['communication-types-chart__svg'])}
            viewBox={`0 0 ${DONUT_SIZE} ${DONUT_SIZE}`}
          >
            <g transform={`rotate(-90 ${DONUT_CENTER} ${DONUT_CENTER})`}>
              {segments.map((segment) => (
                <circle
                  key={segment.type}
                  className={cn(styles['communication-types-chart__segment'])}
                  cx={DONUT_CENTER}
                  cy={DONUT_CENTER}
                  r={DONUT_RADIUS}
                  stroke={segment.color}
                  strokeWidth={DONUT_STROKE_WIDTH}
                  strokeDasharray={segment.dashArray}
                  strokeDashoffset={segment.dashOffset}
                />
              ))}
              {seam && (
                <circle
                  className={cn(styles['communication-types-chart__segment'])}
                  cx={DONUT_CENTER}
                  cy={DONUT_CENTER}
                  r={DONUT_RADIUS}
                  stroke={seam.color}
                  strokeWidth={DONUT_STROKE_WIDTH}
                  strokeDasharray={seam.dashArray}
                  strokeDashoffset={seam.dashOffset}
                />
              )}
            </g>
            {segments.map((segment) => (
              <text
                key={segment.type}
                className={cn(styles['communication-types-chart__value'])}
                x={segment.label.x}
                y={segment.label.y}
              >
                {formatNumber(segment.count)}
              </text>
            ))}
          </svg>
          <div className={cn(styles['communication-types-chart__total'])}>
            <span>{t('adminDashboard.communicationTypes.total')}</span>
            <span>
              {t('adminDashboard.communicationTypes.totalCount', { count: formatNumber(total) })}
            </span>
          </div>
        </div>
        <ul className={cn(styles['communication-types-chart__legend'])}>
          {mockCommunicationTypes.map((item) => (
            <li key={item.type} className={cn(styles['communication-types-chart__legend-item'])}>
              <div className={cn(styles['communication-types-chart__legend-content'])}>
                <span
                  className={cn(styles['communication-types-chart__legend-dot'])}
                  style={{ backgroundColor: item.color }}
                />
                {t(`adminDashboard.communicationTypes.types.${item.type}`)}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </DashboardBlock>
  );
};

export default CommunicationTypesChart;
