export const getPercent = (value: number, max: number): number => {
  if (max <= 0) return 0;

  return Math.min((value / max) * 100, 100);
};
