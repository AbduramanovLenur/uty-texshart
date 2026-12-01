import type { FC } from 'react';
import { useSearchParams } from 'react-router-dom';

import { Dashboard } from '@widgets/dashboard';
import { AdminDashboard } from '@widgets/admin-dashboard';

const DashboardPage: FC = () => {
  const [searchParams] = useSearchParams();
  const role = searchParams.get('role');
  const isAdmin =
    role?.toLowerCase() === 'admin' ||
    (searchParams.has('admin') && searchParams.get('admin') !== 'false');

  if (isAdmin) {
    return <AdminDashboard />;
  }

  return <Dashboard />;
};

export default DashboardPage;
