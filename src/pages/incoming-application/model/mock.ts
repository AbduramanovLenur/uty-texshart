import { ApplicationActionKeys } from '@features/application-actions';

export const mockApplicationId = 'ARZ-31234123';

export const mockIncomingApplicationActions = [
  { name: ApplicationActionKeys.UPLOAD_CONSTRUCTION_ACT, key: 'employee' },
  { name: ApplicationActionKeys.CONFIRM_CONSTRUCTION_COMPLETION, key: 'employee' },
  { name: ApplicationActionKeys.START_CONSTRUCTION, key: 'employee' },
  { name: ApplicationActionKeys.GRANT_CONSTRUCTION_PERMIT, key: 'employee' },
  { name: ApplicationActionKeys.UPLOAD_PROJECT_FILES, key: 'employee' },
  { name: ApplicationActionKeys.ALLOW_CONSTRUCTION, key: 'employee' },
  { name: ApplicationActionKeys.ISSUE_TECHNICAL_SPECIFICATION, key: 'employee' },
  { name: ApplicationActionKeys.ASSIGN_EMPLOYEE, key: 'employee' },
  { name: ApplicationActionKeys.CONFIRM_ACT, key: 'employee' },
  { name: ApplicationActionKeys.FORWARD, key: 'employee' },
  { name: ApplicationActionKeys.REJECT, key: 'employee' },
];
