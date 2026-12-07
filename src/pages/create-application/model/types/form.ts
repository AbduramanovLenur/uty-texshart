import type { CreateApplicationFormFields } from '@widgets/create-application-form';

export type TFormField = (typeof CreateApplicationFormFields)[keyof typeof CreateApplicationFormFields];

export interface IFormValues {
  [CreateApplicationFormFields.COMMUNICATION_TYPE]?: string;
  [CreateApplicationFormFields.CROSSING_METHOD]?: string;
  [CreateApplicationFormFields.VOLTAGE]?: string;
  [CreateApplicationFormFields.CABLE_COUNT]?: number;
  [CreateApplicationFormFields.CABLE_BRAND]?: string;
  [CreateApplicationFormFields.WORK_METHOD]?: string;
  [CreateApplicationFormFields.PROJECT_GOAL]?: string;
  [CreateApplicationFormFields.LOCATION_PHOTOS]?: File[];
  [CreateApplicationFormFields.COMMENT]?: string;
  [CreateApplicationFormFields.COORDINATES]?: {
    lat: number;
    lng: number;
  };
  [CreateApplicationFormFields.CERTIFICATE]?: string;
}
