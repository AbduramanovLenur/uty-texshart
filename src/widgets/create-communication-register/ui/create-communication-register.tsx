import type { FC } from 'react';
import { Breadcrumb } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import CreateCommunicationRegisterBody from './create-communication-register-body';
import { getBreadcrumbs } from '../model/lib/utils/get-breadcrumbs';

import { LeaveConfirmModal } from '@features/leave-confirm-modal';
import { PageHeader } from '@shared/ui';
import { routes } from '@shared/config';

import styles from './create-communication-register.module.scss';

const CreateCommunicationRegister: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(routes.COMMUNICATIONS_REGISTER);
  };

  return (
    <section className={cn('section')}>
      <div className={cn('section-single-inner')}>
        <Breadcrumb
          classNames={{
            root: cn('breadcrumbs'),
            item: cn('breadcrumbs__item'),
          }}
          items={getBreadcrumbs(t)}
        />
        <PageHeader className={cn(styles['create-communication-register__header'])} onClick={handleBack}>
          {t('createCommunicationRegister.title')}
        </PageHeader>
        <CreateCommunicationRegisterBody />
        <LeaveConfirmModal />
      </div>
    </section>
  );
};

export default CreateCommunicationRegister;
