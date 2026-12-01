import type { ReactNode } from 'react';

export interface IStatusCard {
  title: string,
  count: number,
  icon: ReactNode,
  to?: string,
}
