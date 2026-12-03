import type { FC } from 'react';
import { Button } from 'antd';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import styles from './form-steps-actions.module.scss';

interface IProps {
  isLastStep: boolean;
  isLoading?: boolean;
  onReset?: () => void;
  onBack?: () => void;
  onNext?: () => void;
  onSubmit?: () => void;
  resetText?: string;
  backText?: string;
  nextText?: string;
  submitText?: string;
}

const FormStepsActions: FC<IProps> = ({
  isLastStep,
  isLoading = false,
  onReset,
  onBack,
  onNext,
  onSubmit,
  resetText,
  backText,
  nextText,
  submitText,
}) => {
  const { t } = useTranslation();

  return (
    <div className={cn(styles['form-steps-actions'])}>
      <Button
        className={cn(styles['form-steps-actions__button'])}
        type='default'
        size='large'
        onClick={onReset}
      >
        {resetText ?? t('actions.cancel')}
      </Button>
      {isLastStep && (
        <Button
          className={cn(styles['form-steps-actions__button'])}
          type='default'
          size='large'
          onClick={onBack}
        >
          {backText ?? t('actions.back')}
        </Button>
      )}
      <Button
        className={cn(styles['form-steps-actions__button'])}
        type='primary'
        size='large'
        loading={isLoading}
        onClick={isLastStep ? onSubmit : onNext}
      >
        {isLastStep ? (submitText ?? t('actions.confirm')) : (nextText ?? t('actions.continue'))}
      </Button>
    </div>
  );
};

export default FormStepsActions;
