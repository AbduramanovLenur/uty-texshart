import { NICE_STEPS } from '../../constants/axis';
import type { IAxis } from '../../types/axis';

export const getAxis = (maxValue: number, tickCount: number = 5): IAxis => {
  if (maxValue <= 0) {
    return { max: 1, ticks: [0, 1] };
  }

  const rawStep = maxValue / tickCount;
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const niceStep = (NICE_STEPS.find((step) => step * magnitude >= rawStep) ?? 10) * magnitude;
  const max = Math.ceil(maxValue / niceStep) * niceStep;
  const ticks = Array.from({ length: Math.round(max / niceStep) + 1 }, (_, index) => index * niceStep);

  return { max, ticks };
};
