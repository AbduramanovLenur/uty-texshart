import type { PaymentFilterKeys } from '../constants/filter-keys';

export type TPaymentFilterKey = (typeof PaymentFilterKeys)[keyof typeof PaymentFilterKeys];
