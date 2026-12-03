import type { FormFields } from '../constants/form-fields';

export type TFormField = (typeof FormFields)[keyof typeof FormFields];

export interface IFormValues {
  [FormFields.APPLICANT]: string;
  [FormFields.COMMUNICATION_TYPE]: string;
  [FormFields.CROSSING_METHOD]: string;
  [FormFields.PROJECT_GOAL]: string;
  [FormFields.COMMENT]?: string;
  [FormFields.TECHNICAL_SPECIFICATION]?: File[];
  [FormFields.LOCATION_PHOTOS]?: File[];
  [FormFields.COORDINATES]: [number, number];
}
