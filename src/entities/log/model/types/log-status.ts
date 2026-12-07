import type { LogStatuses } from '../constants/log-statuses';

export type TLogStatus = (typeof LogStatuses)[keyof typeof LogStatuses];
