import type { FC } from 'react';
import cn from 'classnames';
import { Typography } from 'antd';
import { useTranslation } from 'react-i18next';

import { CommunicationsRegisterControls } from '@widgets/communications-register-controls';
import { CommunicationsRegisterTable } from '@widgets/communications-register-table';
import {
  CommunicationRegisterFilterKeys,
  type ICommunicationRegister,
  type TCommunicationRegisterFilterKey,
} from '@entities/communication-register';
import { Periods } from '@shared/config';
import { useTableFilters } from '@shared/lib';

const { Title } = Typography;

const CommunicationsRegisterPage: FC = () => {
  const { t } = useTranslation();
  const {
    filters,
    handleTableChange,
    handlePaginationChange,
    handleFilterChange,
  } = useTableFilters<ICommunicationRegister, TCommunicationRegisterFilterKey>({
    [CommunicationRegisterFilterKeys.PERIOD]: [Periods.CURRENT_MONTH],
  });

  return (
    <section className={cn('section')}>
      <div className={cn('section-inner')}>
        <div className={cn('section-top')}>
          <Title className={cn('section-title')} level={3}>
            {t('communicationsRegister.title')}
          </Title>
          <CommunicationsRegisterControls
            filters={filters}
            onFilterChange={handleFilterChange}
          />
        </div>
        <CommunicationsRegisterTable
          filters={filters}
          onTableChange={handleTableChange}
          onPaginationChange={handlePaginationChange}
        />
      </div>
    </section>
  );
};

export default CommunicationsRegisterPage;
