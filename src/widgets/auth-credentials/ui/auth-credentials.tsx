import type { FC } from 'react';
import { Button, Form, Input } from 'antd';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import cn from 'classnames';

import { FormFields } from '../model/constants/form-fields';
import type { ILoginFormValues } from '../model/types/form';

import { routes } from '@shared/config';

import styles from './auth-credentials.module.scss';

const { Item, useForm } = Form;

const AuthCredentials: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [form] = useForm<ILoginFormValues>();

  const handleFinish = (_values: ILoginFormValues) => {
    navigate(routes.DASHBOARD);
  };

  return (
    <Form
      form={form}
      layout='vertical'
      className={cn(styles['auth-credentials'])}
      onFinish={handleFinish}
      requiredMark
    >
      <div className={cn(styles['auth-credentials__fields'])}>
        <Item
          name={FormFields.LOGIN}
          label={t('authentication.login.login')}
          rules={[{ required: true, message: t('authentication.login.loginRequired') }]}
        >
          <Input
            placeholder={t('authentication.login.loginPlaceholder')}
            size='large'
          />
        </Item>
        <Item
          name={FormFields.PASSWORD}
          label={t('authentication.login.password')}
          rules={[{ required: true, message: t('authentication.login.passwordRequired') }]}
        >
          <Input.Password
            placeholder={t('authentication.login.passwordPlaceholder')}
            size='large'
          />
        </Item>
      </div>
      <Button
        type='primary'
        htmlType='submit'
        size='large'
        block
        className={cn(styles['auth-credentials__submit'])}
      >
        {t('authentication.login.submit')}
      </Button>
    </Form>
  );
};

export default AuthCredentials;
