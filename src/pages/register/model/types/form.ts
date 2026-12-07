import type { RegisterContactsFormFields } from '@widgets/register-contacts-step';
import type { RegisterSmsFormFields } from '@widgets/register-sms-step';

export interface IRegisterFormValues {
  [RegisterContactsFormFields.PHONE]?: string;
  [RegisterContactsFormFields.EMAIL]?: string;
  [RegisterContactsFormFields.AGREED]?: boolean;
  [RegisterSmsFormFields.SMS_CODE]?: string;
}
