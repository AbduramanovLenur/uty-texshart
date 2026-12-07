import { RouterProvider } from 'react-router-dom';
import { Suspense, useEffect, type FC } from 'react';

import { AppProvider } from './providers';
import { systemRouter, router } from './routes';

import { ErrorBoundary } from '@shared/ui';

const IS_APPLICANT = false;

const App: FC = () => {
  const activeRouter = IS_APPLICANT ? systemRouter : router;

  useEffect(() => {
    document.body.classList.add('is-loaded');
  }, []);

  return (
    <ErrorBoundary>
      <Suspense fallback={<div>Loading...</div>}>
        <AppProvider>
          <RouterProvider router={activeRouter} />
        </AppProvider>
      </Suspense>
    </ErrorBoundary>
  );
};

export default App;
