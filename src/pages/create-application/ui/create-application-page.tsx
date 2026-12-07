import { useState, type FC } from 'react';
import cn from 'classnames';
import { Breadcrumb, Button, Form, Typography, type FormProps } from 'antd';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { StepList } from '../model/constants/step-list';
import { getBreadcrumbs } from '../model/lib/utils/get-breadcrumbs';
import { getSteps } from '../model/lib/utils/get-steps';
import type { IFormValues } from '../model/types/form';
import type { TStep } from '../model/types/step';

import {
  CreateApplicationForm,
  CreateApplicationFormFields,
} from '@widgets/create-application-form';
import { LeaveConfirmModal, skipLeaveConfirmState } from '@features/leave-confirm-modal';
import {
  open as openSignApplicationModal,
  SignApplicationModal,
} from '@features/sign-application-modal';
import { ViewInvoiceModal } from '@features/view-invoice-modal';
import { EImzo, type IEImzoPkcs7Response } from '@features/e-imzo';
import { MapField } from '@features/map';
import { FormSteps, FormStepsActions, PageHeader } from '@shared/ui';
import { routes } from '@shared/config';
import { IconFilePlus } from '@shared/assets';

import styles from './create-application-page.module.scss';

const { Title } = Typography;
const { useForm, useWatch } = Form;

const CreateApplicationPage: FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [form] = useForm<IFormValues>();
  const [step, setStep] = useState<TStep>(StepList.FORM);
  const certificate = useWatch<string | undefined>(CreateApplicationFormFields.CERTIFICATE, form);

  const breadcrumbs = getBreadcrumbs(t);
  const isMapStep = step === StepList.MAP;

  const handleBackToList = () => {
    navigate(routes.APPLICATIONS);
  };

  const handleStepChange = (value: number) => {
    setStep(value as TStep);
  };

  const handleReset = () => {
    form.resetFields();
    navigate(routes.APPLICATIONS);
  };

  const handlePrevStep = () => {
    setStep(StepList.FORM);
  };

  const handleNextStep = async () => {
    await form.validateFields().then(() => {
      setStep(StepList.MAP);
    });
  };

  const handleSubmit = () => {
    form.submit();
  };

  const handleFinish = (_values: IFormValues) => {
    dispatch(openSignApplicationModal());
  };

  const handleFinishFailed: NonNullable<FormProps<IFormValues>['onFinishFailed']> = ({ errorFields }) => {
    const hasFormErrors = errorFields.some(
      ({ name }) => name[0] !== CreateApplicationFormFields.COORDINATES,
    );

    if (isMapStep && hasFormErrors) {
      setStep(StepList.FORM);
    }
  };

  const handleSelectCertificate = (response: IEImzoPkcs7Response) => {
    form.setFieldValue(CreateApplicationFormFields.CERTIFICATE, response.pkcs7_64);
  };

  const handleCloseSignModal = () => {
    form.setFieldValue(CreateApplicationFormFields.CERTIFICATE, undefined);
  };

  const handleSaveDraft = () => {
    form.getFieldsValue(true);
    navigate(routes.APPLICATIONS, { state: skipLeaveConfirmState });
  };

  return (
    <section className={cn('section')}>
      <div className={cn('section-single-inner')}>
        <Breadcrumb
          classNames={{
            root: cn('breadcrumbs'),
            item: cn('breadcrumbs__item'),
          }}
          items={breadcrumbs}
        />
        <PageHeader
          className={cn(styles['create-application-page__header'])}
          onClick={handleBackToList}
        >
          {t('createApplication.title')}
        </PageHeader>
        <div className={cn(styles['create-application-page__body'])}>
          <FormSteps
            items={getSteps(t)}
            current={step}
            onChange={handleStepChange}
          />
          <div className={cn(styles['create-application-page__content'])}>
            <div className={cn(styles['create-application-page__top'])}>
              <Title className={cn(styles['create-application-page__label'])} level={5}>
                {t('createApplication.top.title')}
              </Title>
              <Button
                className={cn(styles['create-application-page__draft'])}
                type='default'
                icon={<IconFilePlus />}
                size='large'
                onClick={handleSaveDraft}
              >
                {t('createApplication.top.saveDraft')}
              </Button>
            </div>
            <Form
              form={form}
              className={cn(styles['create-application-page__form'])}
              layout='vertical'
              preserve
              onFinish={handleFinish}
              onFinishFailed={handleFinishFailed}
            >
              <div
                className={cn(styles['create-application-page__step'])}
                hidden={isMapStep}
              >
                <CreateApplicationForm />
              </div>
              <div
                className={cn(styles['create-application-page__step'])}
                hidden={!isMapStep}
              >
                <MapField
                  name={CreateApplicationFormFields.COORDINATES}
                  isActive={isMapStep}
                />
              </div>
            </Form>
            <FormStepsActions
              isLastStep={isMapStep}
              backText={t('createApplication.bottom.back')}
              submitText={t('createApplication.bottom.submit')}
              onReset={handleReset}
              onBack={handlePrevStep}
              onNext={handleNextStep}
              onSubmit={handleSubmit}
            />
          </div>
        </div>
        <SignApplicationModal onClose={handleCloseSignModal}>
          <EImzo
            value={certificate}
            onChange={handleSelectCertificate}
          />
        </SignApplicationModal>
        <LeaveConfirmModal />
        <ViewInvoiceModal />
      </div>
    </section>
  );
};

export default CreateApplicationPage;
