import type { CreateCommunicationRegisterFormFields } from '@widgets/create-communication-register-form';

export interface IFormValues {
  [CreateCommunicationRegisterFormFields.APPLICANT]?: string;
  [CreateCommunicationRegisterFormFields.COMMUNICATION_TYPE]?: string;
  [CreateCommunicationRegisterFormFields.CROSSING_METHOD]?: string;
  [CreateCommunicationRegisterFormFields.PROJECT_GOAL]?: string;
  [CreateCommunicationRegisterFormFields.COMMENT]?: string;
  [CreateCommunicationRegisterFormFields.TECHNICAL_SPECIFICATION]?: File[];
  [CreateCommunicationRegisterFormFields.LOCATION_PHOTOS]?: File[];
  [CreateCommunicationRegisterFormFields.COORDINATES]?: {
    lat: number;
    lng: number;
  };
}
