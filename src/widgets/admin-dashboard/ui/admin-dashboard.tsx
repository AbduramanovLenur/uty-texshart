import type { FC } from 'react';
import cn from 'classnames';

import AdminDashboardOverview from './admin-dashboard-overview';
import RegionsChart from './regions-chart';
import RegionsReport from './regions-report';
import CommunicationTypesChart from './communication-types-chart';
import RegistryChart from './registry-chart';

import styles from './admin-dashboard.module.scss';

const AdminDashboard: FC = () => {
  return (
    <section className={cn('section')}>
      <div className={cn(styles['admin-dashboard'], 'scrollbar')}>
        <AdminDashboardOverview />
        <div className={cn(styles['admin-dashboard__row'])}>
          <RegionsChart />
        </div>
        <div className={cn(styles['admin-dashboard__row'])}>
          <RegionsReport />
        </div>
        <div
          className={cn(
            styles['admin-dashboard__row'],
            styles['admin-dashboard__row--columns'],
          )}
        >
          <CommunicationTypesChart />
          <RegistryChart />
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
