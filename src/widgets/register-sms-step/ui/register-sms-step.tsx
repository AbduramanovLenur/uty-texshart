import type { FC } from 'react';
import { Form, Input } from 'antd';
import { useTranslation } from 'react-i18next';

import { RegisterSmsFormFields } from '../model/constants/form-fields';

const { Item } = Form;

interface IProps {
  isActive: boolean;
}

const RegisterSmsStep: FC<IProps> = ({ isActive }) => {
  const { t } = useTranslation();

  return (
    <Item
      label={t('register.sms.codeLabel')}
      name={RegisterSmsFormFields.SMS_CODE}
      rules={
        isActive
          ? [
              {
                required: true,
                whitespace: true,
                message: t('register.validation.smsRequired'),
              },
            ]
          : []
      }
    >
      <Input
        size='large'
        placeholder={t('register.sms.codePlaceholder')}
        inputMode='numeric'
      />
    </Item>
  );
};

export default RegisterSmsStep;
