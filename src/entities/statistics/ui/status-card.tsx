import type { FC } from 'react';
import { Link } from 'react-router-dom';
import cn from 'classnames';

import type { IStatusCard } from '../model/types/statistics';

import { IconArrowUpRight } from '@shared/assets';
import { formatNumber } from '@shared/utils';

import styles from './status-card.module.scss';

interface IProps {
  item: IStatusCard;
}

const StatusCard: FC<IProps> = ({ item }) => {
  return (
    <div
      className={cn(styles['status-card'])}
    >
      <div className={cn(styles['status-card__icon'])}>
        {item.icon}
      </div>
      <div className={cn(styles['status-card__body'])}>
        <div className={cn(styles['status-card__content'])}>
          <div className={cn(styles['status-card__title'])}>{item.title}</div>
          <div className={cn(styles['status-card__count'])}>{formatNumber(item.count)}</div>
        </div>
        {item.to && (
          <Link
            className={cn(styles['status-card__link'])}
            to={item.to}
            aria-label={item.title}
          >
            <IconArrowUpRight />
          </Link>
        )}
      </div>
    </div>
  );
};

export default StatusCard;
