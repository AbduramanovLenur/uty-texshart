import type { TableProps } from 'antd';
import { Checkbox, type CheckboxProps } from 'antd';
import { useTranslation } from 'react-i18next';

import type { IModule, IPermissionItem, IRole } from '@entities/user';

export const useGetColumns = (
  role?: IRole,
  module?: IModule,
): TableProps<IPermissionItem>['columns'] => {
  const { t } = useTranslation();

  const createPermissionChangeHandler = (_permission: string): CheckboxProps['onChange'] => {
    return () => {
      if (!role || !module) return;
      // TODO: Integrate role permission update with backend
    };
  };

  return [
    {
      title: t('roles.headers.module'),
      width: '50%',
      render: (_, record) => record.label,
    },
    {
      title: t('roles.headers.permission'),
      width: '50%',
      render: (_, record: IPermissionItem) => {
        const checked = Boolean(role?.permissions?.includes(record.key));

        return (
          <Checkbox
            key={`${role?.id}-${record.key}`}
            defaultChecked={checked}
            disabled={!role?.permissions_editable}
            onChange={createPermissionChangeHandler(record.key)}
          />
        );
      },
    },
  ];
};
