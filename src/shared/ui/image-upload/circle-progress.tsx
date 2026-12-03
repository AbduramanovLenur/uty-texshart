import type { FC } from 'react';
import cn from 'classnames';

import {
  CIRCLE_SIZE,
  CIRCLE_STROKE_WIDTH,
  CIRCLE_TRAIL_STROKE_WIDTH,
} from './model/constants/circle-progress';
import { UPLOAD_PROGRESS_MAX } from './model/constants/upload';

import styles from './circle-progress.module.scss';

interface IProps {
  percent: number;
}

const center = CIRCLE_SIZE / 2;
const radius = (CIRCLE_SIZE - CIRCLE_STROKE_WIDTH) / 2;
const circumference = 2 * Math.PI * radius;

const CircleProgress: FC<IProps> = ({ percent }) => {
  const offset = circumference * (1 - Math.min(Math.max(percent, 0), UPLOAD_PROGRESS_MAX) / UPLOAD_PROGRESS_MAX);

  return (
    <div className={cn(styles['circle-progress__wrap'])}>
      <svg width={CIRCLE_SIZE} height={CIRCLE_SIZE} viewBox={`0 0 ${CIRCLE_SIZE} ${CIRCLE_SIZE}`}>
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill='none'
          stroke='rgba(255, 255, 255, 0.35)'
          strokeWidth={CIRCLE_TRAIL_STROKE_WIDTH}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill='none'
          stroke='#ffffff'
          strokeWidth={CIRCLE_STROKE_WIDTH}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap='round'
          transform={`rotate(-90 ${center} ${center})`}
          style={{ transition: 'stroke-dashoffset 0.25s ease' }}
        />
      </svg>
      <span className={cn(styles['circle-progress__text'])}>{percent}%</span>
    </div>
  );
};

export default CircleProgress;
