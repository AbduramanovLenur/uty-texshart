import { Button, Switch, type TableProps } from 'antd';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import {
  CrossingMethodFilterKeys,
  type ICrossingMethod,
  type TCrossingMethodFilterKey,
} from '@entities/reference-data';
import type { TTableFilterState } from '@shared/types';

import styles from './crossing-methods-table.module.scss';

export const useGetColumns = (
  filters: TTableFilterState<TCrossingMethodFilterKey>,
): TableProps<ICrossingMethod>['columns'] => {
  const { t } = useTranslation();

  const createStatusChangeHandler = (_id: string) => (_checked: boolean) => {
    // TODO: Integrate crossing method status toggle with backend
  };

  return [
    {
      title: t('headers.crossingMethod'),
      key: CrossingMethodFilterKeys.CROSSING_METHOD,
      minWidth: 365,
      render: (_, record) => record.crossingMethod,
      filteredValue: filters.crossingMethod,
      filters: [
        {
          text: 'Catalog 1',
          value: 'Catalog 1',
        },
        {
          text: 'Catalog 2',
          value: 'Catalog 2',
        },
        {
          text: 'Catalog 3',
          value: 'Catalog 3',
        },
      ],
      filterSearch: true,
    },
    {
      title: t('headers.communicationType'),
      key: CrossingMethodFilterKeys.COMMUNICATION_TYPE,
      minWidth: 365,
      render: (_, record) => record.communicationType,
      filteredValue: filters.communicationType,
      filters: [
        {
          text: 'Catalog 1',
          value: 'Catalog 1',
        },
        {
          text: 'Catalog 2',
          value: 'Catalog 2',
        },
        {
          text: 'Catalog 3',
          value: 'Catalog 3',
        },
      ],
      filterSearch: true,
    },
    {
      title: '',
      key: 'actions',
      width: 200,
      render: () => (
        <Button className={cn(styles['crossing-methods-table__edit'])} type='link'>
          {t('actions.edit')}
        </Button>
      ),
    },
    {
      title: t('headers.status'),
      key: 'status',
      width: 120,
      render: (_, record) => (
        <Switch
          checked={record.isActive}
          onChange={createStatusChangeHandler(record.id)}
        />
      ),
    },
  ];
};
