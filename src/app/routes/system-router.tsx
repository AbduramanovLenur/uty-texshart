import { createBrowserRouter } from 'react-router-dom';

import {
  AuthPage,
  LoginPage,
  RegisterPage,
  DashboardPage,
  ApplicationsPage,
  ApplicationPage,
  CreateApplicationPage,
  PaymentHistoryPage,
  NotificationsPage,
  ProfilePage,
} from './pages';

import RequireGuest from './guards/require-guest';
import RequireAuth from './guards/require-auth';
import HomeRedirect from './guards/home-redirect';
import { DefaultLayout } from '../layouts/default-layout';
import { RootLayout } from '../layouts/root-layout';

import { ErrorBoundary } from '@shared/ui';
import { routes } from '@shared/config';

const routeFallback = <div>Loading...</div>;

const systemRouter = createBrowserRouter([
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
            element: <DashboardPage />,
          },
          {
            path: routes.APPLICATIONS,
            element: <ApplicationsPage />,
          },
          {
            path: routes.SINGLE_APPLICATION(':id'),
            element: <ApplicationPage />,
          },
          {
            path: routes.CREATE_APPLICATION(),
            element: <CreateApplicationPage />,
          },
          {
            path: routes.PAYMENT_HISTORY,
            element: <PaymentHistoryPage />,
          },
          {
            path: routes.NOTIFICATIONS,
            element: <NotificationsPage />,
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

export default systemRouter;
