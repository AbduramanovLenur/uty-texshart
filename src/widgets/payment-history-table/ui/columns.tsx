import type { TableProps } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import cn from 'classnames';

import { open as openViewInvoiceModal } from '@features/view-invoice-modal';
import { TableDateRangeFilter, TableSearchFilter } from '@shared/ui';
import {
  PaymentFilterKeys,
  type IPayment,
  type TPaymentFilterKey,
} from '@entities/payment';
import { routes } from '@shared/config';
import type { TTableFilterState } from '@shared/types';
import { getSortOrder } from '@shared/utils';

export const useGetColumns = (filters: TTableFilterState<TPaymentFilterKey>): TableProps<IPayment>['columns'] => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const createOpenInvoiceHandler = (id: string) => () => {
    dispatch(openViewInvoiceModal({ id }));
  };

  return [
    {
      title: t('headers.paymentId'),
      key: PaymentFilterKeys.PAYMENT_ID,
      width: 325,
      sorter: true,
      sortOrder: getSortOrder(filters, PaymentFilterKeys.PAYMENT_ID),
      filteredValue: filters.paymentId,
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
        <TableSearchFilter
          setSelectedKeys={setSelectedKeys}
          selectedKeys={selectedKeys}
          confirm={confirm}
          clearFilters={clearFilters}
          placeholder={t('placeholders.paymentId')}
          clearLabel={t('placeholders.clear')}
          searchLabel={t('placeholders.search')}
        />
      ),
      filterIcon: (filtered: boolean) => (
        <SearchOutlined style={{ color: filtered ? 'var(--ant-blue)' : undefined }} />
      ),
      render: (_, record) => record.idText,
    },
    {
      title: t('headers.invoice'),
      key: PaymentFilterKeys.INVOICE_ID,
      width: 200,
      sorter: true,
      sortOrder: getSortOrder(filters, PaymentFilterKeys.INVOICE_ID),
      filteredValue: filters.invoiceId,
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
      render: (_, record) => (
        <button
          className={cn('table-trigger')}
          type='button'
          onClick={createOpenInvoiceHandler(record.idText)}
        >
          {record.invoiceText}
        </button>
      ),
    },
    {
      title: t('headers.applicationId'),
      key: PaymentFilterKeys.APPLICATION_ID,
      width: 325,
      sorter: true,
      sortOrder: getSortOrder(filters, PaymentFilterKeys.APPLICATION_ID),
      filteredValue: filters.applicationId,
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
        <TableSearchFilter
          setSelectedKeys={setSelectedKeys}
          selectedKeys={selectedKeys}
          confirm={confirm}
          clearFilters={clearFilters}
          placeholder={t('placeholders.applicationId')}
          clearLabel={t('placeholders.clear')}
          searchLabel={t('placeholders.search')}
        />
      ),
      filterIcon: (filtered: boolean) => (
        <SearchOutlined style={{ color: filtered ? 'var(--ant-blue)' : undefined }} />
      ),
      render: (_, record) => (
        <Link className={cn('table-trigger')} to={routes.SINGLE_APPLICATION(record.idText)}>
          {record.idText}
        </Link>
      ),
    },
    {
      title: t('headers.date'),
      key: PaymentFilterKeys.DATE,
      minWidth: 200,
      sorter: true,
      sortOrder: getSortOrder(filters, PaymentFilterKeys.DATE),
      filteredValue: filters.date,
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
        <TableDateRangeFilter
          setSelectedKeys={setSelectedKeys}
          selectedKeys={selectedKeys}
          confirm={confirm}
          clearFilters={clearFilters}
          displayFormat='DD.MM.YYYY'
          valueFormat='YYYY-MM-DD'
          clearLabel={t('placeholders.clear')}
          searchLabel={t('placeholders.search')}
        />
      ),
      render: (_, record) => record.date,
    },
  ];
};
