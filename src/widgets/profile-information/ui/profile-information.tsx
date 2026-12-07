import type { FC } from 'react';
import { Button } from 'antd';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import { mockProfileData } from '../model/mock';

import { AvatarUpload } from '@shared/ui';
import { useLogoutConfirm } from '@features/logout';
import { EditInformationModal, open as openEditInformationModal } from '@features/edit-information-modal';
import { IconLogout, IconPen } from '@shared/assets';

import styles from './profile-information.module.scss';

const ProfileInformation: FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { confirmLogout } = useLogoutConfirm();

  const handleOpenEditInformationModal = () => {
    dispatch(openEditInformationModal({ id: mockProfileData.id }));
  };

  return (
    <div className={cn(styles['profile-information'])}>
      <div className={cn(styles['profile-information__card'])}>
        <div className={cn(styles['profile-information__body'])}>
          <AvatarUpload
            defaultValue={mockProfileData.avatarUrl}
            initials={mockProfileData.initials}
          />
          <div className={cn(styles['profile-information__content'])}>
            <div className={cn(styles['profile-information__info'])}>
              <div className={cn(styles['profile-information__field'])}>
                <span className={cn(styles['profile-information__label'])}>
                  {t('profile.company')}
                </span>
                <span className={cn(styles['profile-information__value'])}>
                  {mockProfileData.companyName}
                </span>
              </div>
              <div className={cn(styles['profile-information__field'])}>
                <span className={cn(styles['profile-information__label'])}>
                  {t('profile.pinfl')}
                </span>
                <span className={cn(styles['profile-information__value'])}>
                  {mockProfileData.pinfl}
                </span>
              </div>
              <div className={cn(styles['profile-information__field'])}>
                <span className={cn(styles['profile-information__label'])}>
                  {t('profile.director')}
                </span>
                <span className={cn(styles['profile-information__value'])}>
                  {mockProfileData.directorName}
                </span>
              </div>
              <div className={cn(styles['profile-information__field'])}>
                <span className={cn(styles['profile-information__label'])}>
                  {t('profile.phone')}
                </span>
                <span className={cn(styles['profile-information__value'])}>
                  {mockProfileData.phone}
                </span>
              </div>
              <div className={cn(styles['profile-information__field'])}>
                <span className={cn(styles['profile-information__label'])}>
                  {t('profile.address')}
                </span>
                <span className={cn(styles['profile-information__value'])}>
                  {mockProfileData.address}
                </span>
              </div>
            </div>
            <Button
              className={cn(styles['profile-information__edit-btn'])}
              type='link'
              icon={<IconPen />}
              onClick={handleOpenEditInformationModal}
            >
              {t('actions.edit')}
            </Button>
          </div>
        </div>
      </div>
      <div className={cn(styles['profile-information__footer'])}>
        <Button
          className={cn(styles['profile-information__logout-btn'])}
          type='default'
          icon={<IconLogout />}
          onClick={confirmLogout}
        >
          {t('profile.logout')}
        </Button>
      </div>
      <EditInformationModal />
    </div>
  );
};

export default ProfileInformation;
