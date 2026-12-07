import type {
  ProfileSessionFilterKeys,
  UserFilterKeys,
} from '../constants/filter-keys';

export type TUserFilterKey = (typeof UserFilterKeys)[keyof typeof UserFilterKeys];

export type TProfileSessionFilterKey =
  (typeof ProfileSessionFilterKeys)[keyof typeof ProfileSessionFilterKeys];
