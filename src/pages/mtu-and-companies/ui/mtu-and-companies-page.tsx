import { useState, type FC } from 'react';
import { Button, Tabs, Typography, type TabsProps } from 'antd';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import cn from 'classnames';

import { MtuTable } from '@widgets/mtu-table';
import { CompaniesTable } from '@widgets/companies-table';
import {
  MtuAndCompaniesModal,
  MtuAndCompaniesTypes,
  open as openMtuAndCompaniesModal,
  type TMtuAndCompaniesType,
} from '@features/mtu-and-companies-modal';
import { IconPlus } from '@shared/assets';

const { Title } = Typography;

const MtuAndCompaniesPage: FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState<TMtuAndCompaniesType>(MtuAndCompaniesTypes.MTU);

  const handleOpenCreateModal = () => {
    dispatch(openMtuAndCompaniesModal({ type: activeTab }));
  };

  const handleTabChange = (key: string) => {
    setActiveTab(key as TMtuAndCompaniesType);
  };

  const items: TabsProps['items'] = [
    {
      key: MtuAndCompaniesTypes.MTU,
      label: t('mtuAndCompanies.tabs.mtu'),
      children: <MtuTable />,
    },
    {
      key: MtuAndCompaniesTypes.COMPANIES,
      label: t('mtuAndCompanies.tabs.companies'),
      children: <CompaniesTable />,
    },
  ];

  return (
    <section className={cn('section')}>
      <div className={cn('section-inner')}>
        <div className={cn('section-top')}>
          <Title className={cn('section-title')} level={3}>
            {t('mtuAndCompanies.title')}
          </Title>
          <Button
            className={cn('create-btn')}
            type='primary'
            icon={<IconPlus />}
            onClick={handleOpenCreateModal}
          >
            {t('mtuAndCompanies.create')}
          </Button>
        </div>
        <div className={cn('tabs')}>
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
        <MtuAndCompaniesModal />
      </div>
    </section>
  );
};

export default MtuAndCompaniesPage;
