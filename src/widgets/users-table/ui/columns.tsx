import { Switch, type TableProps } from 'antd';
import { Link } from 'react-router-dom';
import { SearchOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import { TableSearchFilter } from '@shared/ui';
import {
  UserFilterKeys,
  maskPinfl,
  type IUserInfo,
  type TUserFilterKey,
} from '@entities/user';
import { routes } from '@shared/config';
import type { TTableFilterState } from '@shared/types';
import { getSortOrder } from '@shared/utils';

export const useGetColumns = (filters: TTableFilterState<TUserFilterKey>): TableProps<IUserInfo>['columns'] => {
  const { t } = useTranslation();

  const createStatusChangeHandler = (_id: string) => (_checked: boolean) => {
    // TODO: Integrate user status toggle with backend
  };

  return [
    {
      title: t('headers.user'),
      key: UserFilterKeys.USER,
      minWidth: 200,
      sorter: true,
      sortOrder: getSortOrder(filters, UserFilterKeys.USER),
      render: (_, record) => (
        <Link to={routes.SINGLE_USER(record.id)} className={cn('table-trigger')}>
          {record.name}
        </Link>
      ),
      filteredValue: filters.user,
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
        <TableSearchFilter
          setSelectedKeys={setSelectedKeys}
          selectedKeys={selectedKeys}
          confirm={confirm}
          clearFilters={clearFilters}
          placeholder={t('placeholders.user')}
          clearLabel={t('placeholders.clear')}
          searchLabel={t('placeholders.search')}
        />
      ),
      filterIcon: (filtered: boolean) => (
        <SearchOutlined style={{ color: filtered ? 'var(--ant-blue)' : undefined }} />
      ),
    },
    {
      title: t('headers.role'),
      key: UserFilterKeys.ROLE,
      width: 165,
      render: (_, record) => record.role,
      filteredValue: filters.role,
      filters: [
        {
          text: 'Category 1',
          value: 'Category 1',
        },
        {
          text: 'Category 2',
          value: 'Category 2',
        },
        {
          text: 'Category 3',
          value: 'Category 3',
        },
      ],
      filterSearch: true,
    },
    {
      title: t('headers.userMtu'),
      key: UserFilterKeys.MTU,
      width: 190,
      render: (_, record) => record.mtu,
      filteredValue: filters.mtu,
      filters: [
        {
          text: 'Category 1',
          value: 'Category 1',
        },
        {
          text: 'Category 2',
          value: 'Category 2',
        },
        {
          text: 'Category 3',
          value: 'Category 3',
        },
      ],
      filterSearch: true,
    },
    {
      title: t('headers.pinfl'),
      key: UserFilterKeys.PINFL,
      minWidth: 165,
      render: (_, record) => maskPinfl(record.pinfl),
      filteredValue: filters.pinfl,
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
        <TableSearchFilter
          setSelectedKeys={setSelectedKeys}
          selectedKeys={selectedKeys}
          confirm={confirm}
          clearFilters={clearFilters}
          placeholder={t('placeholders.pinfl')}
          clearLabel={t('placeholders.clear')}
          searchLabel={t('placeholders.search')}
        />
      ),
      filterIcon: (filtered: boolean) => (
        <SearchOutlined style={{ color: filtered ? 'var(--ant-blue)' : undefined }} />
      ),
    },
    {
      title: t('headers.status'),
      key: UserFilterKeys.STATUS,
      width: 165,
      render: (_, record) => (
        <Switch
          defaultChecked={record.status}
          onChange={createStatusChangeHandler(record.id)}
        />
      ),
      filteredValue: filters.status,
      filters: [
        {
          text: 'Category 1',
          value: 'Category 1',
        },
        {
          text: 'Category 2',
          value: 'Category 2',
        },
        {
          text: 'Category 3',
          value: 'Category 3',
        },
      ],
      filterSearch: true,
    },
    {
      title: t('headers.lastLogin'),
      key: UserFilterKeys.LAST_LOGIN,
      minWidth: 165,
      sorter: true,
      sortOrder: getSortOrder(filters, UserFilterKeys.LAST_LOGIN),
      render: (_, record) => record.lastLogin,
      filteredValue: filters.lastLogin,
      filters: [
        {
          text: 'Category 1',
          value: 'Category 1',
        },
        {
          text: 'Category 2',
          value: 'Category 2',
        },
        {
          text: 'Category 3',
          value: 'Category 3',
        },
      ],
      filterSearch: true,
    },
  ];
};
