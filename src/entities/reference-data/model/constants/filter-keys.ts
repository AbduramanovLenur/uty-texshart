export const CommunicationTypeFilterKeys = {
  NAME: 'name',
} as const;

export const CrossingMethodFilterKeys = {
  CROSSING_METHOD: 'crossingMethod',
  COMMUNICATION_TYPE: 'communicationType',
} as const;

export const TechnicalParameterFilterKeys = {
  TECHNICAL_PARAMETER: 'technicalParameter',
  CROSSING_METHODS: 'crossingMethods',
  COMMUNICATION_TYPE: 'communicationType',
} as const;
