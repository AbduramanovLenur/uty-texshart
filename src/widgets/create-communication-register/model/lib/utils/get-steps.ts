import type { StepsProps } from 'antd';
import type { TFunction } from 'i18next';

export const getSteps = (t: TFunction): NonNullable<StepsProps['items']> => [
  {
    title: t('createCommunicationRegister.steps.step1.title'),
    content: t('createCommunicationRegister.steps.step1.content'),
  },
  {
    title: t('createCommunicationRegister.steps.step2.title'),
    content: t('createCommunicationRegister.steps.step2.content'),
  },
];
