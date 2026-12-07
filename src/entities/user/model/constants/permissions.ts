import { Modules } from './modules';

export const Permissions = {
  ROLE_VIEW: `${Modules.ROLE}.view`,
  ROLE_MANAGE: `${Modules.ROLE}.manage`,

  USER_VIEW: `${Modules.USER}.view`,
  USER_MANAGE: `${Modules.USER}.manage`,

  DEPARTMENT_VIEW: `${Modules.DEPARTMENT}.view`,
  DEPARTMENT_MANAGE: `${Modules.DEPARTMENT}.manage`,

  AUDIT_VIEW: `${Modules.AUDIT}.view`,

  REFDATA_MANAGE: `${Modules.REFDATA}.manage`,

  APPLICATION_SUBMIT: `${Modules.APPLICATION}.submit`,
  APPLICATION_VIEW_OWN: `${Modules.APPLICATION}.view_own`,
  APPLICATION_VIEW: `${Modules.APPLICATION}.view`,
  APPLICATION_ACCEPT: `${Modules.APPLICATION}.accept`,
  APPLICATION_ROUTE: `${Modules.APPLICATION}.route`,
  APPLICATION_DECIDE: `${Modules.APPLICATION}.decide`,

  ACT_PREPARE: `${Modules.ACT}.prepare`,
  ACT_REVIEW: `${Modules.ACT}.review`,
  ACT_ASSIGN: `${Modules.ACT}.assign`,
  ACT_REVIEW_CRITICAL: `${Modules.ACT}.review_critical`,

  TERMS_MANAGE: `${Modules.TERMS}.manage`,

  PAYMENT_MANAGE: `${Modules.PAYMENT}.manage`,

  LETTER_MANAGE: `${Modules.LETTER}.manage`,

  CALENDAR_MANAGE: `${Modules.CALENDAR}.manage`,

  REGISTRY_VIEW: `${Modules.REGISTRY}.view`,
  REGISTRY_MANAGE: `${Modules.REGISTRY}.manage`,
} as const;
