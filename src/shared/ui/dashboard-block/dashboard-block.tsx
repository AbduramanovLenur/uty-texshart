import type { FC, ReactNode } from 'react';
import { Typography } from 'antd';
import cn from 'classnames';

import styles from './dashboard-block.module.scss';

const { Title } = Typography;

interface IProps {
  title: string;
  description?: string;
  legend?: ReactNode;
  children: ReactNode;
  className?: string;
}

const DashboardBlock: FC<IProps> = ({
  title,
  description,
  legend,
  children,
  className,
}) => {
  return (
    <div className={cn(styles['dashboard-block'], className)}>
      <div className={cn(styles['dashboard-block__header'])}>
        <Title className={cn(styles['dashboard-block__title'])} level={4}>
          {title}
        </Title>
        {description && (
          <div className={cn(styles['dashboard-block__description'])}>
            {description}
          </div>
        )}
        {legend}
      </div>
      {children}
    </div>
  );
};

export default DashboardBlock;
