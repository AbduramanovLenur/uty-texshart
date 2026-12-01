import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import type { IDashboardFilters } from '../model/types/filter';

import { StatusCard, type IStatusCard } from '@entities/statistics';
import { routes } from '@shared/config';
import {
  IconBook,
  IconConstruction,
  IconDataWrong,
  IconDone,
  IconLoading,
  IconPassport,
  IconFileDocument,
  IconCalendarClock,
} from '@shared/assets';

import styles from './admin-dashboard-statistics.module.scss';

interface IProps {
  filters: IDashboardFilters;
}

const AdminDashboardStatistics: FC<IProps> = ({ filters }) => {
  const { t } = useTranslation();

  console.log('AdminDashboardStatistics filters', filters);

  const stats: IStatusCard[] = [
    {
      title: t('adminDashboard.statistics.registeredLegalEntities'),
      count: 45,
      icon: <IconPassport />,
      to: routes.USERS,
    },
    {
      title: t('adminDashboard.statistics.totalApplications'),
      count: 325,
      icon: <IconDone />,
      to: routes.APPLICATIONS,
    },
    {
      title: t('adminDashboard.statistics.underReview'),
      count: 31,
      icon: <IconLoading />,
      to: routes.APPLICATIONS,
    },
    {
      title: t('adminDashboard.statistics.technicalSpecificationsIssued'),
      count: 4533,
      icon: <IconBook />,
      to: routes.TECHNICAL_SPECIFICATIONS,
    },
    {
      title: t('adminDashboard.statistics.inConstruction'),
      count: 67,
      icon: <IconConstruction />,
      to: routes.APPLICATIONS,
    },
    {
      title: t('adminDashboard.statistics.registeredCommunications'),
      count: 7663,
      icon: <IconFileDocument />,
      to: routes.COMMUNICATIONS_REGISTER,
    },
    {
      title: t('adminDashboard.statistics.rejected'),
      count: 35,
      icon: <IconDataWrong />,
      to: routes.APPLICATIONS,
    },
    {
      title: t('adminDashboard.statistics.deadlineIn3Days'),
      count: 35,
      icon: <IconCalendarClock />,
      to: routes.APPLICATIONS,
    },
    {
      title: t('adminDashboard.statistics.deadlineIn10Days'),
      count: 35,
      icon: <IconCalendarClock />,
      to: routes.APPLICATIONS,
    },
  ];

  return (
    <ul className={cn(styles['admin-dashboard-statistics'])}>
      {stats.map((item) => (
        <li key={item.title}>
          <StatusCard item={item} />
        </li>
      ))}
    </ul>
  );
};

export default AdminDashboardStatistics;
