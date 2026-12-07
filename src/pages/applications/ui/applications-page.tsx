import type { FC } from 'react';
import { Typography, Button } from 'antd';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import cn from 'classnames';

import { ApplicationsTable } from '@widgets/applications-table';
import { IconDownload, IconPlus } from '@shared/assets';
import { routes } from '@shared/config';

import styles from './applications-page.module.scss';

const { Title } = Typography;

const ApplicationsPage: FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleCreateApplication = () => {
    navigate(routes.CREATE_APPLICATION());
  };

  return (
    <section className={cn('section')}>
      <div className={cn('section-inner')}>
        <div className={cn(styles['applications-page__top'])}>
          <Title className={cn(styles['applications-page__title'])} level={3}>
            {t('applications.title')}
          </Title>
          <Button
            className={cn(styles['applications-page__download'])}
            type='default'
            icon={<IconDownload />}
          >
            {t('actions.download')}
          </Button>
          <Button
            className={cn('create-btn')}
            type='primary'
            icon={<IconPlus />}
            onClick={handleCreateApplication}
          >
            {t('applications.create')}
          </Button>
        </div>
        <ApplicationsTable />
      </div>
    </section>
  );
};

export default ApplicationsPage;
