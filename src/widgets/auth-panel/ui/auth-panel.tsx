import type { FC, ReactNode } from 'react';
import { Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import { LanguageSwitcher } from '@features/language-switcher';

import styles from './auth-panel.module.scss';

const { Title } = Typography;

interface IProps {
  children: ReactNode;
}

const AuthPanel: FC<IProps> = ({ children }) => {
  const { t } = useTranslation();

  return (
    <div className={cn(styles['auth-panel'], 'scrollbar')}>
      <div className={cn(styles['auth-panel__top'])}>
        <div className={cn(styles['auth-panel__logo-project'])}>
          <img
            src='/images/svg/logo-primary.svg'
            alt='logo'
            loading='lazy'
            width={160}
            height={40}
          />
        </div>
        <LanguageSwitcher />
      </div>
      <div className={cn(styles['auth-panel__body'])}>
        <Title className={cn(styles['auth-panel__title'])} level={3}>
          {t('authentication.authPanel.welcome')}
        </Title>
        <Title className={cn(styles['auth-panel__subtitle'])} level={5}>
          {t('authentication.authPanel.signInPrompt')}
        </Title>
        {children}
      </div>
      <div className={cn(styles['auth-panel__copyright'])}>
        {t('authentication.authPanel.copyright')}
      </div>
    </div>
  );
};

export default AuthPanel;
