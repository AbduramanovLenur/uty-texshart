import type { FC } from 'react';
import cn from 'classnames';
import { Breadcrumb, Button, Tabs, type TabsProps } from 'antd';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

import { TabKeys } from '../model/constants/tab-keys';
import { getBreadcrumbs } from '../model/lib/utils/get-breadcrumbs';
import { mockUserDetails } from '../model/mock';

import { UserDetailsCard } from '@entities/user';
import { CreateUserModal, open as openCreateUserModal } from '@features/create-user-modal';
import { PageHeader } from '@shared/ui';
import { routes } from '@shared/config';
import { IconPen } from '@shared/assets';

import styles from './user-page.module.scss';

const UserPage: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams<{ id: string }>();
  const breadcrumbs = getBreadcrumbs(t);

  const handleEdit = () => {
    dispatch(openCreateUserModal({ id }));
  };

  const handleBack = () => {
    navigate(routes.USERS);
  };

  const editButton = (
    <Button
      className={cn(styles['user-page__edit-btn'])}
      type='link'
      icon={<IconPen />}
      onClick={handleEdit}
    >
      {t('actions.edit')}
    </Button>
  );

  const tabItems: TabsProps['items'] = [
    {
      key: TabKeys.FIRST_TAB,
      label: t('users.tabs.info'),
      children: (
        <div className={cn(styles['user-page__content'])}>
          <UserDetailsCard user={mockUserDetails} actionSlot={editButton} />
        </div>
      ),
    },
  ];

  return (
    <section className={cn(styles['user-page'], 'section')}>
      <div className={cn('section-single-inner')}>
        <Breadcrumb
          classNames={{
            root: cn('breadcrumbs'),
            item: cn('breadcrumbs__item'),
          }}
          items={breadcrumbs}
        />
        <div className={cn(styles['user-page__top'])}>
          <PageHeader onClick={handleBack}>
            {mockUserDetails.name}
          </PageHeader>
        </div>
        <div className={cn('tabs')}>
          <Tabs
            classNames={{
              root: cn('tabs__root'),
              header: cn('tabs__header'),
              item: cn(styles['user-page__tab'], 'tabs__item'),
            }}
            defaultActiveKey={TabKeys.FIRST_TAB}
            items={tabItems}
          />
        </div>
        <CreateUserModal />
      </div>
    </section>
  );
};

export default UserPage;
