import type { roles } from '../constants/roles';

export type TRole = (typeof roles)[keyof typeof roles];
