import type { FC } from 'react';
import { Button, Form, Input, Modal } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import { FormFields } from '../model/constants/form-fields';
import { validatePhone } from '../model/lib/helpers/validators';
import { close, stateModal } from '../model/store/slice';
import type { IFormValues } from '../model/types/form';

const { Item, useForm } = Form;

const EditInformationModal: FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { isOpen, id } = useSelector(stateModal);
  const [form] = useForm<IFormValues>();

  const handleClose = () => {
    form.resetFields();
    dispatch(close());
  };

  const handleSubmit = () => {
    form.submit();
  };

  const handleFinish = (values: IFormValues) => {
    console.log({ id, ...values });
    handleClose();
  };

  return (
    <Modal
      className={cn('modal')}
      classNames={{
        body: cn('form-body'),
      }}
      open={isOpen}
      onCancel={handleClose}
      title={t('editInformationModal.title')}
      centered
      width={520}
      destroyOnHidden
      footer={
        <div className={cn('modal__footer')}>
          <Button
            className={cn('modal__button-close')}
            type='default'
            onClick={handleClose}
          >
            {t('actions.cancel')}
          </Button>
          <Button
            className={cn('modal__button-confirm')}
            type='primary'
            onClick={handleSubmit}
          >
            {t('actions.saveChanges')}
          </Button>
        </div>
      }
    >
      <Form
        form={form}
        className={cn('form')}
        layout='vertical'
        onFinish={handleFinish}
      >
        <Item
          label={t('editInformationModal.fields.phone')}
          name={FormFields.PHONE}
          rules={[
            {
              required: true,
              validator: validatePhone(t),
            },
          ]}
        >
          <Input
            size='large'
            placeholder={t('editInformationModal.fields.phonePlaceholder')}
          />
        </Item>
        <Item
          label={t('editInformationModal.fields.email')}
          name={FormFields.EMAIL}
          rules={[
            {
              type: 'email',
              message: t('editInformationModal.validation.emailInvalid'),
            },
          ]}
        >
          <Input
            size='large'
            placeholder={t('editInformationModal.fields.emailPlaceholder')}
          />
        </Item>
        <Item
          label={t('editInformationModal.fields.comment')}
          name={FormFields.COMMENT}
        >
          <Input
            size='large'
            placeholder={t('editInformationModal.fields.commentPlaceholder')}
          />
        </Item>
      </Form>
    </Modal>
  );
};

export default EditInformationModal;
