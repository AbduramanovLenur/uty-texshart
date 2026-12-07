import { useState, type FC } from 'react';
import { Button, Typography } from 'antd';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import { modules, roles } from '../model/mock';

import { RolesSidebar } from '@widgets/roles-sidebar';
import { RolePermissionsTable } from '@widgets/role-permissions-table';
import { CreateRoleModal, open as openCreateRoleModal } from '@features/create-role-modal';
import { IconPlus } from '@shared/assets';

import styles from './roles-page.module.scss';

const { Title } = Typography;

const RolesPage: FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [selectedRoleId, setSelectedRoleId] = useState<number | undefined>(() => roles[0]?.id);
  const [selectedModuleKey, setSelectedModuleKey] = useState<string | undefined>(() => modules[0]?.module);

  const selectedRole = roles.find((role) => role.id === selectedRoleId);
  const selectedModule = modules.find((module) => module.module === selectedModuleKey);

  const handleOpenCreateModal = () => {
    dispatch(openCreateRoleModal());
  };

  const handleSelectRole = (roleId: number) => {
    setSelectedRoleId(roleId);
  };

  const handleSelectModule = (moduleKey: string) => {
    setSelectedModuleKey(moduleKey);
  };

  return (
    <section className={cn('section')}>
      <div className={cn('section-inner')}>
        <div className={cn('section-top')}>
          <Title className={cn('section-title')} level={3}>
            {t('roles.title')}
          </Title>
          <Button
            className={cn('create-btn')}
            type='primary'
            icon={<IconPlus />}
            onClick={handleOpenCreateModal}
          >
            {t('roles.create')}
          </Button>
        </div>
        <div className={cn(styles['roles-page__body'])}>
          <RolesSidebar
            roles={roles}
            selectedRole={selectedRole}
            onSelectRole={handleSelectRole}
            modules={modules}
            selectedModule={selectedModule}
            onSelectModule={handleSelectModule}
          />
          <RolePermissionsTable
            role={selectedRole}
            module={selectedModule}
          />
        </div>
        <CreateRoleModal />
      </div>
    </section>
  );
};

export default RolesPage;
