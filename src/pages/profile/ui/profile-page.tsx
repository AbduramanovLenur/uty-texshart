import { useState, type FC } from 'react';
import { Tabs, Typography, type TabsProps } from 'antd';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import { TabKeys } from '../model/constants/tab-keys';
import type { TTabKey } from '../model/types/tab-key';

import { ProfileInformation } from '@widgets/profile-information';
import { ProfileSessionsTable } from '@widgets/profile-sessions-table';

import styles from './profile-page.module.scss';

const { Title } = Typography;

const ProfilePage: FC = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<TTabKey>(TabKeys.FIRST_TAB);

  const handleTabChange = (key: string) => {
    setActiveTab(key as TTabKey);
  };

  const items: TabsProps['items'] = [
    {
      key: TabKeys.FIRST_TAB,
      label: t('profile.tabs.info'),
      children: <ProfileInformation />,
    },
    {
      key: TabKeys.SECOND_TAB,
      label: t('profile.tabs.sessionsHistory'),
      children: <ProfileSessionsTable />,
    },
  ];

  return (
    <section className={cn(styles['profile-page'], 'section')}>
      <div className={cn(styles['profile-page__inner'], 'section-inner')}>
        <Title className={cn(styles['profile-page__title'], 'section-title')} level={3}>
          {t('profile.page')}
        </Title>
        <div className={cn(styles['profile-page__tabs'], 'tabs')}>
          <Tabs
            classNames={{
              root: cn('tabs__root'),
              header: cn('tabs__header'),
              item: cn('tabs__item'),
            }}
            activeKey={activeTab}
            onChange={handleTabChange}
            items={items}
          />
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;
