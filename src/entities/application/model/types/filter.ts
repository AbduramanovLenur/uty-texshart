import type {
  ApplicationFilterKeys,
  IncomingApplicationFilterKeys,
} from '../constants/filter-keys';

export type TApplicationFilterKey =
  (typeof ApplicationFilterKeys)[keyof typeof ApplicationFilterKeys];

export type TIncomingApplicationFilterKey =
  (typeof IncomingApplicationFilterKeys)[keyof typeof IncomingApplicationFilterKeys];
