import type { Periods } from '../config';

export type TPeriod = (typeof Periods)[keyof typeof Periods];
