import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Table } from 'antd';
import cn from 'classnames';

import { useGetColumns } from './columns';
import { logsMock } from '../model/mock';

import type { ILogItem, TLogFilterKey } from '@entities/log';
import { useTableFilters } from '@shared/lib';
import { Paginator } from '@shared/ui';

const LogsTable: FC = () => {
  const { t } = useTranslation();
  const { filters, handleTableChange, handlePaginationChange } = useTableFilters<ILogItem, TLogFilterKey>();
  const columns = useGetColumns(filters);
  const total = 125;

  return (
    <div className={cn('table-wrapper')}>
      <div className={cn('table-wrapper-body', 'scrollbar')}>
        <Table<ILogItem>
          rowKey='key'
          classNames={{
            root: cn('table'),
            header: {
              cell: cn('table-header-cell'),
            },
            body: {
              row: cn('table-body-row'),
            },
          }}
          dataSource={logsMock}
          columns={columns}
          pagination={false}
          scroll={{ x: 'max-content' }}
          onChange={handleTableChange}
        />
      </div>
      <div className={cn('table-wrapper-pagination')}>
        <Paginator
          total={total}
          page={filters.page}
          limit={filters.limit}
          onChange={handlePaginationChange}
          summary={t('summary', { count: total })}
        />
      </div>
    </div>
  );
};

export default LogsTable;
