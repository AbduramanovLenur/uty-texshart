import { useState, type FC } from 'react';
import { Form, type FormProps } from 'antd';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import cn from 'classnames';

import CreateApplicationTop from './create-application-top';
import CreateApplicationForm from './create-application-form';

import { StepList } from '../model/constants/step-list';
import { FormFields } from '../model/constants/form-fields';
import { getSteps } from '../model/lib/utils/get-steps';
import type { IFormValues } from '../model/types/form';

import { skipLeaveConfirmState } from '@features/leave-confirm-modal';
import { open as openSignApplicationModal, SignApplicationModal } from '@features/sign-application-modal';
import { EImzo, type IEImzoPkcs7Response } from '@features/e-imzo';
import { MapField } from '@features/map';
import { FormSteps, FormStepsActions } from '@shared/ui';
import { routes } from '@shared/config';

import styles from './create-application-body.module.scss';

const { useForm, useWatch } = Form;

const CreateApplicationBody: FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form] = useForm<IFormValues>();
  const [step, setStep] = useState(StepList.FORM);
  const certificate = useWatch<string | undefined>(FormFields.CERTIFICATE, form);

  const onChangeStep = (value: number) => {
    setStep(value);
  };

  const handleReset = () => {
    form.resetFields();
    navigate(routes.APPLICATIONS);
  };

  const handleBack = () => {
    setStep(StepList.FORM);
  };

  const handleNext = async () => {
    await form.validateFields().then(() => {
      setStep(StepList.MAP);
    });
  };

  const handleSubmit = () => {
    form.submit();
  };

  const handleFinish = (values: IFormValues) => {
    console.log('Form submit values:', values);
    dispatch(openSignApplicationModal());
  };

  const handleFinishFailed: NonNullable<FormProps<IFormValues>['onFinishFailed']> = ({ errorFields }) => {
    const hasFormErrors = errorFields.some(({ name }) => name[0] !== FormFields.COORDINATES);

    if (step === StepList.MAP && hasFormErrors) {
      setStep(StepList.FORM);
    }
  };

  const handleSelectCertificate = (response: IEImzoPkcs7Response) => {
    form.setFieldValue(FormFields.CERTIFICATE, response.pkcs7_64);
  };

  const handleCloseSignModal = () => {
    form.setFieldValue(FormFields.CERTIFICATE, undefined);
  };

  const handleSaveDraft = () => {
    const draftValues = form.getFieldsValue(true);
    console.log('Draft values:', draftValues);
    navigate(routes.APPLICATIONS, { state: skipLeaveConfirmState });
  };

  return (
    <div className={cn(styles['create-application-body'])}>
      <FormSteps
        items={getSteps(t)}
        current={step}
        onChange={onChangeStep}
      />
      <div className={cn(styles['create-application-body__content'])}>
        <CreateApplicationTop
          onSaveDraft={handleSaveDraft}
        />
        <Form
          form={form}
          className={cn(styles['create-application-body__form'])}
          layout='vertical'
          preserve
          onFinish={handleFinish}
          onFinishFailed={handleFinishFailed}
        >
          <div
            className={cn(styles['create-application-body__step'])}
            hidden={step !== StepList.FORM}
          >
            <CreateApplicationForm />
          </div>
          <div
            className={cn(styles['create-application-body__step'])}
            hidden={step !== StepList.MAP}
          >
            <MapField
              name={FormFields.COORDINATES}
              isActive={step === StepList.MAP}
            />
          </div>
        </Form>
        <FormStepsActions
          isLastStep={step === StepList.MAP}
          backText={t('createApplication.bottom.back')}
          submitText={t('createApplication.bottom.submit')}
          onReset={handleReset}
          onBack={handleBack}
          onNext={handleNext}
          onSubmit={handleSubmit}
        />
      </div>
      <SignApplicationModal onClose={handleCloseSignModal}>
        <EImzo
          value={certificate}
          onChange={handleSelectCertificate}
        />
      </SignApplicationModal>
    </div>
  );
};

export default CreateApplicationBody;
