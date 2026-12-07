import type { FC } from 'react';
import cn from 'classnames';

import { AdminDashboardOverview } from '@widgets/admin-dashboard-overview';
import { RegionsChart } from '@widgets/regions-chart';
import { RegionsReport } from '@widgets/regions-report';
import { CommunicationTypesChart } from '@widgets/communication-types-chart';
import { RegistryChart } from '@widgets/registry-chart';

import styles from './admin-dashboard-page.module.scss';

const AdminDashboardPage: FC = () => {
  return (
    <section className={cn('section')}>
      <div className={cn(styles['admin-dashboard-page'], 'scrollbar')}>
        <div className={cn(styles['admin-dashboard-page__row'])}>
          <AdminDashboardOverview title='adminDashboard.title' />
        </div>
        <div className={cn(styles['admin-dashboard-page__row'])}>
          <RegionsChart />
        </div>
        <div className={cn(styles['admin-dashboard-page__row'])}>
          <RegionsReport />
        </div>
        <div
          className={cn(
            styles['admin-dashboard-page__row'],
            styles['admin-dashboard-page__row--columns'],
          )}
        >
          <CommunicationTypesChart />
          <RegistryChart />
        </div>
      </div>
    </section>
  );
};

export default AdminDashboardPage;
