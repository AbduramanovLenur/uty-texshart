import type { CommunicationRegisterFilterKeys } from '../constants/filter-keys';

export type TCommunicationRegisterFilterKey =
  (typeof CommunicationRegisterFilterKeys)[keyof typeof CommunicationRegisterFilterKeys];
