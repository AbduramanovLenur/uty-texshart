import type { FC } from 'react';
import { Navigate } from 'react-router-dom';

import { routes } from '@shared/config';

const HomeRedirect: FC = () => {
    return <Navigate to={routes.DASHBOARD} replace />;
};

export default HomeRedirect;
