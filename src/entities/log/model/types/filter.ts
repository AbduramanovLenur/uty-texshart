import type { LogFilterKeys } from '../constants/filter-keys';

export type TLogFilterKey = (typeof LogFilterKeys)[keyof typeof LogFilterKeys];
