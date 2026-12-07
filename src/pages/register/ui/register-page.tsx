import { useEffect, useState, type FC } from 'react';
import { Button, Form, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import cn from 'classnames';

import { REDIRECT_DELAY_MS, REGISTER_COMPANY_NAME } from '../model/constants/register';
import { StepList } from '../model/constants/step-list';
import type { IRegisterFormValues } from '../model/types/form';
import type { IStepHeader, TStep } from '../model/types/step';

import {
  RegisterContactsFormFields,
  RegisterContactsStep,
  maskPhoneTail,
} from '@widgets/register-contacts-step';
import { RegisterSmsStep } from '@widgets/register-sms-step';
import { RegisterTermsModal } from '@features/register-terms-modal';
import { routes } from '@shared/config';

import styles from './register-page.module.scss';

const { Title } = Typography;
const { useForm, useWatch } = Form;

const RegisterPage: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [form] = useForm<IRegisterFormValues>();
  const [step, setStep] = useState<TStep>(StepList.CONTACTS);

  const phone = useWatch(RegisterContactsFormFields.PHONE, form);

  useEffect(() => {
    if (step !== StepList.SUCCESS) {
      return;
    }

    const timer = window.setTimeout(() => {
      navigate(routes.DASHBOARD);
    }, REDIRECT_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [step, navigate]);

  const headerByStep: Record<TStep, IStepHeader> = {
    [StepList.CONTACTS]: {
      title: t('register.contacts.title', { name: REGISTER_COMPANY_NAME }),
      subtitle: t('register.contacts.subtitle'),
    },
    [StepList.SMS_CODE]: {
      title: t('register.sms.title'),
      subtitle: t('register.sms.subtitle', { phone: maskPhoneTail(phone) }),
    },
    [StepList.SUCCESS]: {
      title: t('register.success.title'),
      subtitle: t('register.success.subtitle'),
    },
  };

  const currentHeader = headerByStep[step];

  const handleBack = () => {
    if (step === StepList.SMS_CODE) {
      setStep(StepList.CONTACTS);
      return;
    }

    navigate(routes.AUTH);
  };

  const handleFinish = (_values: IRegisterFormValues) => {
    if (step === StepList.CONTACTS) {
      setStep(StepList.SMS_CODE);
      return;
    }

    if (step === StepList.SMS_CODE) {
      setStep(StepList.SUCCESS);
    }
  };

  return (
    <section className={cn(styles['register-page'])}>
      <div className={cn(styles['register-page__inner'])}>
        <div className={cn(styles['register-page__overlay'])}>
          <div className={cn(styles['register-page__illustration'])} />

          <Title className={cn(styles['register-page__title'])} level={3}>
            {currentHeader.title}
          </Title>
          <p className={cn(styles['register-page__subtitle'])}>
            {currentHeader.subtitle}
          </p>

          {step !== StepList.SUCCESS && (
            <Form
              form={form}
              className={cn(styles['register-page__form'])}
              layout='vertical'
              preserve
              onFinish={handleFinish}
            >
              <div
                className={cn(styles['register-page__step'])}
                hidden={step !== StepList.CONTACTS}
              >
                <RegisterContactsStep isActive={step === StepList.CONTACTS} />
              </div>

              <div
                className={cn(styles['register-page__step'])}
                hidden={step !== StepList.SMS_CODE}
              >
                <RegisterSmsStep isActive={step === StepList.SMS_CODE} />
              </div>

              <div className={cn(styles['register-page__actions'])}>
                <Button
                  className={cn(styles['register-page__button'])}
                  type='default'
                  size='large'
                  onClick={handleBack}
                >
                  {t('register.actions.back')}
                </Button>
                <Button
                  className={cn(styles['register-page__button'])}
                  type='primary'
                  size='large'
                  htmlType='submit'
                >
                  {t('register.actions.continue')}
                </Button>
              </div>
            </Form>
          )}
        </div>
        <RegisterTermsModal />
      </div>
    </section>
  );
};

export default RegisterPage;
