import type { FC } from 'react';
import cn from 'classnames';
import { Breadcrumb, Button, Tabs, type TabsProps } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { TabKeys } from '../model/constants/tab-keys';
import { getBreadcrumbs } from '../model/lib/utils/get-breadcrumbs';

import { ApplicationInformation } from '@widgets/application-information';
import { ApplicationMap } from '@widgets/application-map';
import { PageHeader } from '@shared/ui';
import { routes } from '@shared/config';
import { IconPen } from '@shared/assets';

import styles from './application-page.module.scss';

const ApplicationPage: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const breadcrumbs = getBreadcrumbs(t);

  const handleBack = () => {
    navigate(routes.APPLICATIONS);
  };

  const tabItems: TabsProps['items'] = [
    {
      key: TabKeys.FIRST_TAB,
      label: t('application.tabs.info'),
      children: <ApplicationInformation />,
    },
    {
      key: TabKeys.SECOND_TAB,
      label: t('application.tabs.map'),
      children: <ApplicationMap />,
    },
  ];

  return (
    <section className={cn('section')}>
      <div className={cn('section-single-inner')}>
        <Breadcrumb
          classNames={{
            root: cn('breadcrumbs'),
            item: cn('breadcrumbs__item'),
          }}
          items={breadcrumbs}
        />
        <div className={cn(styles['application-page__top'])}>
          <PageHeader onClick={handleBack}>
            ARZ-31234123
          </PageHeader>
          <Button
            className={cn(styles['application-page__btn'])}
            type='default'
            size='large'
            icon={<IconPen />}
          >
            {t('actions.editApplication')}
          </Button>
        </div>
        <div className={cn('tabs')}>
          <Tabs
            classNames={{
              root: cn('tabs__root'),
              header: cn(styles['application-page__tabs-header'], 'tabs__header'),
              item: cn('tabs__item'),
            }}
            defaultActiveKey={TabKeys.FIRST_TAB}
            items={tabItems}
          />
        </div>
      </div>
    </section>
  );
};

export default ApplicationPage;
