import { useState, type FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Typography } from 'antd';
import cn from 'classnames';

import { DashboardStatistics } from '@widgets/dashboard-statistics';
import { RecentApplications, recentApplicationsMock } from '@widgets/recent-applications';
import { ApplicationDetails } from '@widgets/application-details';

import styles from './dashboard-page.module.scss';

const { Title } = Typography;

const DashboardPage: FC = () => {
  const { t } = useTranslation();
  const [selectedId, setSelectedId] = useState<string>(() => recentApplicationsMock[0]?.id ?? '');

  const handleSelectApplication = (id: string) => {
    setSelectedId(id);
  };

  return (
    <section className={cn('section')}>
      <div className={cn(styles['dashboard-page__inner'])}>
        <Title className={cn(styles['dashboard-page__title'])} level={3}>
          {t('dashboard.title')}
        </Title>
        <DashboardStatistics />
        <div className={cn(styles['dashboard-page__body'])}>
          <RecentApplications
            activeId={selectedId}
            onSelect={handleSelectApplication}
          />
          <ApplicationDetails id={selectedId} />
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;
