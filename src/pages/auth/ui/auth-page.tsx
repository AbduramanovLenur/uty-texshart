import type { FC } from 'react';
import cn from 'classnames';

import { AuthPromo } from '@widgets/auth-promo';
import { AuthPanel } from '@widgets/auth-panel';
import { AuthServices } from '@widgets/auth-services';

import styles from './auth-page.module.scss';

const AuthPage: FC = () => {
  return (
    <section>
      <div className={cn(styles['auth-page__inner'])}>
        <AuthPromo />
        <AuthPanel>
          <AuthServices />
        </AuthPanel>
      </div>
    </section>
  );
};

export default AuthPage;
