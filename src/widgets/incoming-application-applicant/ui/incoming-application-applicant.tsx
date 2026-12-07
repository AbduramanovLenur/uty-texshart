import type { FC } from 'react';
import { Typography } from 'antd';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import { userDocuments } from '../model/mock';

import { open as openViewPdfModal } from '@features/view-pdf-modal';
import { UserInfo } from '@entities/user';
import { PreviewFile } from '@shared/ui';

import styles from './incoming-application-applicant.module.scss';

const { Title } = Typography;

const IncomingApplicationApplicant: FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleViewPassport = () => {
    dispatch(openViewPdfModal({ url: userDocuments.passport.url }));
  };

  const handleViewLicense = () => {
    dispatch(openViewPdfModal({ url: userDocuments.license.url }));
  };

  return (
    <div className={cn(styles['incoming-application-applicant'])}>
      <UserInfo />
      <div className={cn(styles['incoming-application-applicant__documents'], 'scrollbar')}>
        <div>
          <Title className={cn(styles['incoming-application-applicant__documents-title'])} level={5}>
            {t('userDocuments.idCard')}
          </Title>
          <PreviewFile
            file={{
              name: t('userDocuments.idCard'),
              url: userDocuments.passport.url,
              size: userDocuments.passport.size,
              extensionFile: 'PDF',
            }}
            isDownload
            isView
            onView={handleViewPassport}
          />
        </div>
        <div>
          <Title className={cn(styles['incoming-application-applicant__documents-title'])} level={5}>
            {t('userDocuments.license')}
          </Title>
          <PreviewFile
            file={{
              name: t('userDocuments.license'),
              url: userDocuments.license.url,
              size: userDocuments.license.size,
              extensionFile: 'PDF',
            }}
            isDownload
            isView
            onView={handleViewLicense}
          />
        </div>
      </div>
    </div>
  );
};

export default IncomingApplicationApplicant;
