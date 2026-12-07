import type { FC } from 'react';
import cn from 'classnames';

import { AuthPromo } from '@widgets/auth-promo';
import { AuthPanel } from '@widgets/auth-panel';
import { AuthCredentials } from '@widgets/auth-credentials';

import styles from './login-page.module.scss';

const LoginPage: FC = () => {
  return (
    <section>
      <div className={cn(styles['login-page__inner'])}>
        <AuthPromo />
        <AuthPanel>
          <AuthCredentials />
        </AuthPanel>
      </div>
    </section>
  );
};

export default LoginPage;
