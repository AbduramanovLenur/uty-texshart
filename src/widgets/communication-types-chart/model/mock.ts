import type { ICommunicationTypeStat } from './types/communication-type';

export const mockCommunicationTypes: ICommunicationTypeStat[] = [
  { type: 'electricCommunication', count: 332, color: '#3d8fdc' },
  { type: 'fiberOptic', count: 534, color: '#04bfc4' },
  { type: 'powerSupply', count: 254, color: '#ec7f45' },
  { type: 'waterPipes', count: 238, color: '#cf85ee' },
  { type: 'gasPipeline', count: 154, color: '#7d6cf0' },
  { type: 'other', count: 42, color: '#63cc32' },
];
