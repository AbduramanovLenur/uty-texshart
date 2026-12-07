import { createBrowserRouter } from 'react-router-dom';

import {
  AuthPage,
  LoginPage,
  RegisterPage,
  AdminDashboardPage,
  IncomingApplicationsPage,
  IncomingApplicationPage,
  NotificationsPage,
  TechnicalSpecificationsPage,
  CommunicationsRegisterPage,
  CreateCommunicationRegisterPage,
  ProfilePage,
  UsersPage,
  UserPage,
  RolesPage,
  ReferenceDataPage,
  MtuAndCompaniesPage,
  LogsPage,
} from './pages';

import RequireGuest from './guards/require-guest';
import RequireAuth from './guards/require-auth';
import HomeRedirect from './guards/home-redirect';
import { DefaultLayout } from '../layouts/default-layout';
import { RootLayout } from '../layouts/root-layout';

import { ErrorBoundary } from '@shared/ui';
import { routes } from '@shared/config';

const routeFallback = <div>Loading...</div>;

const router = createBrowserRouter([
  {
    element: <RequireGuest />,
    errorElement: <ErrorBoundary><span /></ErrorBoundary>,
    hydrateFallbackElement: routeFallback,
    children: [
      {
        element: <DefaultLayout />,
        children: [
          {
            path: routes.AUTH,
            element: <AuthPage />,
          },
          {
            path: routes.LOGIN,
            element: <LoginPage />,
          },
        ],
      },
    ],
  },
  {
    element: <RequireAuth />,
    errorElement: <ErrorBoundary><span /></ErrorBoundary>,
    hydrateFallbackElement: routeFallback,
    children: [
      {
        path: routes.HOME,
        element: <HomeRedirect />,
      },
      {
        element: <DefaultLayout />,
        children: [
          {
            path: routes.REGISTER,
            element: <RegisterPage />,
          },
        ],
      },
      {
        element: <RootLayout />,
        children: [
          {
            path: routes.DASHBOARD,
            element: <AdminDashboardPage />,
          },
          {
            path: routes.APPLICATIONS,
            element: <IncomingApplicationsPage />,
          },
          {
            path: routes.SINGLE_APPLICATION(':id'),
            element: <IncomingApplicationPage />,
          },
          {
            path: routes.NOTIFICATIONS,
            element: <NotificationsPage />,
          },
          {
            path: routes.TECHNICAL_SPECIFICATIONS,
            element: <TechnicalSpecificationsPage />,
          },
          {
            path: routes.COMMUNICATIONS_REGISTER,
            element: <CommunicationsRegisterPage />,
          },
          {
            path: routes.CREATE_COMMUNICATION_REGISTER(),
            element: <CreateCommunicationRegisterPage />,
          },
          {
            path: routes.USERS,
            element: <UsersPage />,
          },
          {
            path: routes.SINGLE_USER(':id'),
            element: <UserPage />,
          },
          {
            path: routes.ROLES,
            element: <RolesPage />,
          },
          {
            path: routes.REFERENCE_DATA,
            element: <ReferenceDataPage />,
          },
          {
            path: routes.MTU_AND_COMPANIES,
            element: <MtuAndCompaniesPage />,
          },
          {
            path: routes.LOGS,
            element: <LogsPage />,
          },
          {
            path: routes.PROFILE,
            element: <ProfilePage />,
          },
        ],
      },
    ],
  },
]);

export default router;
