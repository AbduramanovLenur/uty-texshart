import type { FC } from 'react';
import cn from 'classnames';
import { Breadcrumb, Tabs, type TabsProps } from 'antd';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { TabKeys } from '../model/constants/tab-keys';
import { getBreadcrumbs } from '../model/lib/utils/get-breadcrumbs';
import { mockApplicationId, mockIncomingApplicationActions } from '../model/mock';

import { ApplicationInformation } from '@widgets/application-information';
import { ApplicationMap } from '@widgets/application-map';
import { IncomingApplicationApplicant } from '@widgets/incoming-application-applicant';
import { IncomingApplicationFiles } from '@widgets/incoming-application-files';
import {
  ApplicationActions,
  ApplicationActionKeys,
  type TApplicationActionHandler,
  type TApplicationActionKey,
} from '@features/application-actions';
import { AllowConstructionModal, open as openAllowConstructionModal } from '@features/allow-construction-modal';
import { AssignEmployeeModal, open as openAssignEmployeeModal } from '@features/assign-employee-modal';
import { ConfirmActModal, open as openConfirmActModal } from '@features/confirm-act-modal';
import { ForwardApplicationModal, open as openForwardApplicationModal } from '@features/forward-application-modal';
import { RejectApplicationModal, open as openRejectApplicationModal } from '@features/reject-application-modal';
import { UploadConstructionActModal, open as openUploadConstructionActModal } from '@features/upload-construction-act-modal';
import { UploadProjectFilesModal, open as openUploadProjectFilesModal } from '@features/upload-project-files-modal';
import { UploadTechnicalSpecificationModal, open as openUploadTechnicalSpecificationModal } from '@features/upload-technical-specification-modal';
import { ViewPdfModal } from '@features/view-pdf-modal';
import { PageHeader } from '@shared/ui';
import { routes } from '@shared/config';

import styles from './incoming-application-page.module.scss';

const IncomingApplicationPage: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const breadcrumbs = getBreadcrumbs(t);

  const handleBack = () => {
    navigate(routes.APPLICATIONS);
  };

  const actionHandlers: Partial<Record<TApplicationActionKey, TApplicationActionHandler>> = {
    [ApplicationActionKeys.REJECT]: (key: TApplicationActionKey) => {
      dispatch(openRejectApplicationModal({ id: mockApplicationId, key }));
    },
    [ApplicationActionKeys.FORWARD]: (key: TApplicationActionKey) => {
      dispatch(openForwardApplicationModal({ id: mockApplicationId, key }));
    },
    [ApplicationActionKeys.CONFIRM_ACT]: (key: TApplicationActionKey) => {
      dispatch(openConfirmActModal({ id: mockApplicationId, key }));
    },
    [ApplicationActionKeys.ASSIGN_EMPLOYEE]: (key: TApplicationActionKey) => {
      dispatch(openAssignEmployeeModal({ id: mockApplicationId, key }));
    },
    [ApplicationActionKeys.ISSUE_TECHNICAL_SPECIFICATION]: (key: TApplicationActionKey) => {
      dispatch(openUploadTechnicalSpecificationModal({ id: mockApplicationId, key }));
    },
    [ApplicationActionKeys.ALLOW_CONSTRUCTION]: (key: TApplicationActionKey) => {
      dispatch(openAllowConstructionModal({ id: mockApplicationId, key }));
    },
    [ApplicationActionKeys.UPLOAD_PROJECT_FILES]: (key: TApplicationActionKey) => {
      dispatch(openUploadProjectFilesModal({ id: mockApplicationId, key }));
    },
    [ApplicationActionKeys.UPLOAD_CONSTRUCTION_ACT]: (key: TApplicationActionKey) => {
      dispatch(openUploadConstructionActModal({ id: mockApplicationId, key }));
    },
    [ApplicationActionKeys.GRANT_CONSTRUCTION_PERMIT]: () => {
      // TODO: Integrate grant construction permit action
    },
    [ApplicationActionKeys.START_CONSTRUCTION]: () => {
      // TODO: Integrate start construction action
    },
    [ApplicationActionKeys.CONFIRM_CONSTRUCTION_COMPLETION]: () => {
      // TODO: Integrate confirm construction completion action
    },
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
    {
      key: TabKeys.THIRD,
      label: t('application.tabs.applicantInfo'),
      children: <IncomingApplicationApplicant />,
    },
    {
      key: TabKeys.FOURTH,
      label: t('application.tabs.documents'),
      children: <IncomingApplicationFiles />,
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
        <div className={cn(styles['incoming-application-page__top'])}>
          <PageHeader onClick={handleBack}>
            {mockApplicationId}
          </PageHeader>
          <ApplicationActions
            actions={mockIncomingApplicationActions}
            handlers={actionHandlers}
          />
        </div>
        <div className={cn('tabs')}>
          <Tabs
            classNames={{
              root: cn('tabs__root'),
              header: cn('tabs__header', styles['incoming-application-page__tabs-header']),
              item: cn('tabs__item'),
            }}
            defaultActiveKey={TabKeys.FIRST_TAB}
            items={tabItems}
          />
        </div>
        <ForwardApplicationModal />
        <RejectApplicationModal />
        <ConfirmActModal />
        <AssignEmployeeModal />
        <UploadTechnicalSpecificationModal />
        <AllowConstructionModal />
        <UploadProjectFilesModal />
        <UploadConstructionActModal />
        <ViewPdfModal />
      </div>
    </section>
  );
};

export default IncomingApplicationPage;
