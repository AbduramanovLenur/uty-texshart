import type { FC, MouseEvent } from 'react';
import { Checkbox, Form, Input } from 'antd';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import { RegisterContactsFormFields } from '../model/constants/form-fields';
import { validateAgreement, validatePhone } from '../model/lib/helpers/validators';
import PhoneInput from './phone-input';

import { open as openRegisterTermsModal } from '@features/register-terms-modal';

import styles from './register-contacts-step.module.scss';

const { Item } = Form;

interface IProps {
  isActive: boolean;
}

const RegisterContactsStep: FC<IProps> = ({ isActive }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleTermsClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    dispatch(openRegisterTermsModal());
  };

  return (
    <div className={cn(styles['register-contacts-step'])}>
      <div className={cn(styles['register-contacts-step__wrapper'])}>
        <Item
          label={t('register.contacts.phoneLabel')}
          name={RegisterContactsFormFields.PHONE}
          rules={
            isActive
              ? [
                  {
                    required: true,
                    validator: validatePhone(t),
                  },
                ]
              : []
          }
        >
          <PhoneInput placeholder={t('register.contacts.phonePlaceholder')} />
        </Item>
        <Item
          label={t('register.contacts.emailLabel')}
          name={RegisterContactsFormFields.EMAIL}
          rules={
            isActive
              ? [
                  {
                    type: 'email',
                    message: t('register.validation.emailInvalid'),
                  },
                ]
              : []
          }
        >
          <Input
            size='large'
            placeholder={t('register.contacts.emailPlaceholder')}
          />
        </Item>
      </div>
      <Item
        name={RegisterContactsFormFields.AGREED}
        valuePropName='checked'
        rules={
          isActive
            ? [
                {
                  validator: validateAgreement(t),
                },
              ]
            : []
        }
      >
        <Checkbox className={cn(styles['register-contacts-step__agreement-checkbox'])}>
          <button
            className={cn(styles['register-contacts-step__terms-link'])}
            type='button'
            onClick={handleTermsClick}
          >
            {t('register.contacts.termsLink')}
          </button>
          {' '}
          {t('register.contacts.termsAgreement')}
        </Checkbox>
      </Item>
    </div>
  );
};

export default RegisterContactsStep;
