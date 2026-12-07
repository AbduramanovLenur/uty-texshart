import type {
  CommunicationTypeFilterKeys,
  CrossingMethodFilterKeys,
  TechnicalParameterFilterKeys,
} from '../constants/filter-keys';

export type TCommunicationTypeFilterKey =
  (typeof CommunicationTypeFilterKeys)[keyof typeof CommunicationTypeFilterKeys];

export type TCrossingMethodFilterKey =
  (typeof CrossingMethodFilterKeys)[keyof typeof CrossingMethodFilterKeys];

export type TTechnicalParameterFilterKey =
  (typeof TechnicalParameterFilterKeys)[keyof typeof TechnicalParameterFilterKeys];
