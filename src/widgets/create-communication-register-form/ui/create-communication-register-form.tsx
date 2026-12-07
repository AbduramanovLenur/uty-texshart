import type { FC } from 'react';
import { Form, Input, Select } from 'antd';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import { FormFields } from '../model/constants/form-fields';
import { mockSelectOptions } from '../model/mock';

import { IconDownArrow } from '@shared/assets';
import { FileUpload, ImageUpload } from '@shared/ui';

import styles from './create-communication-register-form.module.scss';

const { Item } = Form;
const { TextArea } = Input;

const CreateCommunicationRegisterForm: FC = () => {
  const { t } = useTranslation();

  return (
    <div className={cn(styles['create-communication-register-form'])}>
      <div className={cn(styles['create-communication-register-form__column'])}>
        <Item
          className={cn(styles['create-communication-register-form__item'])}
          label={t('createCommunicationRegister.form.applicant')}
          name={FormFields.APPLICANT}
          rules={[{
            required: true,
            whitespace: true,
            message: t('createCommunicationRegister.form.validation.applicant'),
          }]}
        >
          <Input
            size='large'
            placeholder={t('createCommunicationRegister.form.applicantPlaceholder')}
          />
        </Item>
        <Item
          className={cn(styles['create-communication-register-form__item'])}
          label={t('createCommunicationRegister.form.communicationType')}
          name={FormFields.COMMUNICATION_TYPE}
          rules={[{
            required: true,
            message: t('createCommunicationRegister.form.validation.communicationType'),
          }]}
        >
          <Select
            size='large'
            options={mockSelectOptions}
            placeholder={t('createCommunicationRegister.form.selectPlaceholder')}
            suffixIcon={<IconDownArrow />}
          />
        </Item>
        <Item
          className={cn(styles['create-communication-register-form__item'])}
          label={t('createCommunicationRegister.form.crossingMethod')}
          name={FormFields.CROSSING_METHOD}
          rules={[{
            required: true,
            message: t('createCommunicationRegister.form.validation.crossingMethod'),
          }]}
        >
          <Select
            size='large'
            options={mockSelectOptions}
            placeholder={t('createCommunicationRegister.form.selectPlaceholder')}
            suffixIcon={<IconDownArrow />}
          />
        </Item>
        <Item
          className={cn(styles['create-communication-register-form__item'])}
          label={t('createCommunicationRegister.form.projectGoal')}
          name={FormFields.PROJECT_GOAL}
          rules={[{
            required: true,
            message: t('createCommunicationRegister.form.validation.projectGoal'),
          }]}
        >
          <Select
            size='large'
            options={mockSelectOptions}
            placeholder={t('createCommunicationRegister.form.selectPlaceholder')}
            suffixIcon={<IconDownArrow />}
          />
        </Item>
        <Item
          className={cn(styles['create-communication-register-form__item'])}
          label={t('createCommunicationRegister.form.comment')}
          name={FormFields.COMMENT}
          rules={[{ whitespace: true }]}
        >
          <TextArea
            className={cn(styles['create-communication-register-form__textarea'])}
            placeholder={t('createCommunicationRegister.form.commentPlaceholder')}
            maxLength={240}
            showCount
          />
        </Item>
      </div>
      <div className={cn(styles['create-communication-register-form__column'])}>
        <Item
          className={cn(styles['create-communication-register-form__item'])}
          label={t('createCommunicationRegister.form.technicalSpecification')}
          name={FormFields.TECHNICAL_SPECIFICATION}
        >
          <FileUpload isMultiple />
        </Item>
        <Item
          className={cn(styles['create-communication-register-form__item'])}
          label={t('createCommunicationRegister.form.locationPhotos')}
          name={FormFields.LOCATION_PHOTOS}
        >
          <ImageUpload />
        </Item>
      </div>
    </div>
  );
};

export default CreateCommunicationRegisterForm;
