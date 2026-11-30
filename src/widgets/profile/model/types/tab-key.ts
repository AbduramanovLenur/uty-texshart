import type { TabKeys } from '../constants/tab-keys';

export type TTabKey = (typeof TabKeys)[keyof typeof TabKeys];
