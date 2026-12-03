import { useState, type FC } from 'react';
import { Form, Typography, type FormProps } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import CreateCommunicationRegisterForm from './create-communication-register-form';
import { FormFields } from '../model/constants/form-fields';
import { StepList } from '../model/constants/step-list';
import { getSteps } from '../model/lib/utils/get-steps';
import type { IFormValues } from '../model/types/form';
import type { TStep } from '../model/types/step';

// import { skipLeaveConfirmState } from '@features/leave-confirm-modal';
import { MapField } from '@features/map';
import { FormSteps, FormStepsActions } from '@shared/ui';
import { routes } from '@shared/config';

import styles from './create-communication-register-body.module.scss';

const { Title } = Typography;
const { useForm } = Form;

const CreateCommunicationRegisterBody: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [form] = useForm<IFormValues>();
  const [step, setStep] = useState<TStep>(StepList.FORM);

  const steps = getSteps(t);
  const isMapStep = step === StepList.MAP;

  const handleChangeStep = (value: number) => {
    setStep(value as TStep);
  };

  const handleReset = () => {
    navigate(routes.COMMUNICATIONS_REGISTER);
  };

  const handleBack = () => {
    setStep(StepList.FORM);
  };

  const handleNext = () => {
    form.validateFields().then(() => setStep(StepList.MAP)).catch(() => {});
  };

  const handleSubmit = () => {
    form.submit();
  };

  const handleFinish = (values: IFormValues) => {
    console.log('Create communication register values:', values);
    // navigate(routes.COMMUNICATIONS_REGISTER, { state: skipLeaveConfirmState });
  };

  const handleFinishFailed: NonNullable<FormProps<IFormValues>['onFinishFailed']> = ({ errorFields }) => {
    const hasFormErrors = errorFields.some(({ name }) => name[0] !== FormFields.COORDINATES);

    if (hasFormErrors) {
      setStep(StepList.FORM);
    }
  };

  return (
    <div className={cn(styles['create-communication-register-body'])}>
      <FormSteps
        items={steps}
        current={step}
        onChange={handleChangeStep}
      />
      <div className={cn(styles['create-communication-register-body__content'])}>
        <Title className={cn(styles['create-communication-register-body__title'])} level={5}>
          {steps[step].content}
        </Title>
        <Form
          form={form}
          className={cn(styles['create-communication-register-body__form'])}
          layout='vertical'
          preserve
          onFinish={handleFinish}
          onFinishFailed={handleFinishFailed}
        >
          <div
            className={cn(styles['create-communication-register-body__step'])}
            hidden={isMapStep}
          >
            <CreateCommunicationRegisterForm />
          </div>
          <div
            className={cn(styles['create-communication-register-body__step'])}
            hidden={!isMapStep}
          >
            <MapField
              name={FormFields.COORDINATES}
              isActive={isMapStep}
            />
          </div>
        </Form>
        <FormStepsActions
          isLastStep={isMapStep}
          onReset={handleReset}
          onBack={handleBack}
          onNext={handleNext}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
};

export default CreateCommunicationRegisterBody;
