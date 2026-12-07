import { useState, type FC } from 'react';
import { Breadcrumb, Form, Typography, type FormProps } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import { StepList } from '../model/constants/step-list';
import { getBreadcrumbs } from '../model/lib/utils/get-breadcrumbs';
import { getSteps } from '../model/lib/utils/get-steps';
import type { IFormValues } from '../model/types/form';
import type { TStep } from '../model/types/step';

import {
  CreateCommunicationRegisterForm,
  CreateCommunicationRegisterFormFields,
} from '@widgets/create-communication-register-form';
import { LeaveConfirmModal } from '@features/leave-confirm-modal';
import { MapField } from '@features/map';
import { FormSteps, FormStepsActions, PageHeader } from '@shared/ui';
import { routes } from '@shared/config';

import styles from './create-communication-register-page.module.scss';

const { Title } = Typography;
const { useForm } = Form;

const CreateCommunicationRegisterPage: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [form] = useForm<IFormValues>();
  const [step, setStep] = useState<TStep>(StepList.FORM);

  const steps = getSteps(t);
  const isMapStep = step === StepList.MAP;

  const handleBackToList = () => {
    navigate(routes.COMMUNICATIONS_REGISTER);
  };

  const handleStepChange = (value: number) => {
    setStep(value as TStep);
  };

  const handleReset = () => {
    navigate(routes.COMMUNICATIONS_REGISTER);
  };

  const handlePrevStep = () => {
    setStep(StepList.FORM);
  };

  const handleNextStep = () => {
    form.validateFields().then(() => setStep(StepList.MAP)).catch(() => {});
  };

  const handleSubmit = () => {
    form.submit();
  };

  const handleFinish = (_values: IFormValues) => {
    // TODO: Integrate communication register creation with backend
  };

  const handleFinishFailed: NonNullable<FormProps<IFormValues>['onFinishFailed']> = ({ errorFields }) => {
    const hasFormErrors = errorFields.some(
      ({ name }) => name[0] !== CreateCommunicationRegisterFormFields.COORDINATES,
    );

    if (hasFormErrors) {
      setStep(StepList.FORM);
    }
  };

  return (
    <section className={cn('section')}>
      <div className={cn('section-single-inner')}>
        <Breadcrumb
          classNames={{
            root: cn('breadcrumbs'),
            item: cn('breadcrumbs__item'),
          }}
          items={getBreadcrumbs(t)}
        />
        <PageHeader
          className={cn(styles['create-communication-register-page__header'])}
          onClick={handleBackToList}
        >
          {t('createCommunicationRegister.title')}
        </PageHeader>
        <div className={cn(styles['create-communication-register-page__body'])}>
          <FormSteps
            items={steps}
            current={step}
            onChange={handleStepChange}
          />
          <div className={cn(styles['create-communication-register-page__content'])}>
            <Title className={cn(styles['create-communication-register-page__title'])} level={5}>
              {steps[step].content}
            </Title>
            <Form
              form={form}
              className={cn(styles['create-communication-register-page__form'])}
              layout='vertical'
              preserve
              onFinish={handleFinish}
              onFinishFailed={handleFinishFailed}
            >
              <div
                className={cn(styles['create-communication-register-page__step'])}
                hidden={isMapStep}
              >
                <CreateCommunicationRegisterForm />
              </div>
              <div
                className={cn(styles['create-communication-register-page__step'])}
                hidden={!isMapStep}
              >
                <MapField
                  name={CreateCommunicationRegisterFormFields.COORDINATES}
                  isActive={isMapStep}
                />
              </div>
            </Form>
            <FormStepsActions
              isLastStep={isMapStep}
              onReset={handleReset}
              onBack={handlePrevStep}
              onNext={handleNextStep}
              onSubmit={handleSubmit}
            />
          </div>
        </div>
        <LeaveConfirmModal />
      </div>
    </section>
  );
};

export default CreateCommunicationRegisterPage;
