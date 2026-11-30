import { useEffect, type FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Typography, Button } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import cn from 'classnames';

import { ApplicationPreview } from '@entities/application';
import { routes } from '@shared/config';
import { IconPlus } from '@shared/assets';

import { applications } from '../model/mock';

import styles from './recent-applications.module.scss';

const { Title } = Typography;

interface IProps {
  activeId?: string;
  onSelect?: (id: string) => void;
}

const RecentApplications: FC<IProps> = ({ activeId, onSelect }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    if (applications[0]?.id) {
      onSelect?.(applications[0]?.id);
    }
  }, [onSelect]);

  const handleCreateApplication = () => {
    navigate(routes.CREATE_APPLICATION());
  };

  return (
    <div className={cn(styles['recent-applications'])}>
      <div className={cn(styles['recent-applications__top'])}>
        <Title className={cn(styles['recent-applications__title'])} level={4}>
          {t('dashboard.recentApplications.title')}
        </Title>
        <Button
          className={cn(styles['recent-applications__button'])}
          icon={<IconPlus />}
          onClick={handleCreateApplication}
        >
          {t('dashboard.recentApplications.create')}
        </Button>
      </div>
      <ul className={cn(styles['recent-applications__list'], 'scrollbar')}>
        {applications.map((item) => (
          <li key={item.id} className={cn(styles['recent-applications__item'])}>
            <ApplicationPreview
              item={item}
              isActive={item.id === activeId}
              onClick={onSelect}
            />
          </li>
        ))}
      </ul>
      <div className={cn(styles['recent-applications__bottom'])}>
        <Link
          className={cn(styles['recent-applications__link'])}
          to={routes.APPLICATIONS}
        >
          {t('dashboard.recentApplications.viewAll')}
        </Link>
      </div>
    </div>
  );
};

export default RecentApplications;
