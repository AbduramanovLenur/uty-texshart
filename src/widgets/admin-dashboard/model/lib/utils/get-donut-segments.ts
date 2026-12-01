import type {
  ICommunicationTypeStat,
  IDonutChart,
  IPoint,
} from '../../types/communication-type';
import {
  DONUT_CAP,
  DONUT_CENTER,
  DONUT_CIRCUMFERENCE,
  DONUT_RADIUS,
  MIN_VISIBLE_LENGTH,
  SEAM_LENGTH,
} from '../../constants/donut';

const getPoint = (length: number): IPoint => {
  const angle = (length / DONUT_CIRCUMFERENCE) * 2 * Math.PI - Math.PI / 2;

  return {
    x: DONUT_CENTER + DONUT_RADIUS * Math.cos(angle),
    y: DONUT_CENTER + DONUT_RADIUS * Math.sin(angle),
  };
};

const getLengths = (counts: number[], circumference: number, minLength: number): number[] => {
  const fixed = new Set<number>();
  let lengths: number[] = [];

  for (let attempt = 0; attempt < counts.length; attempt++) {
    const fixedLength = fixed.size * minLength;
    const freeTotal = counts.reduce((sum, count, index) => (fixed.has(index) ? sum : sum + count), 0);

    lengths = counts.map((count, index) => (
      fixed.has(index) ? minLength : (count / freeTotal) * (circumference - fixedLength)
    ));

    const tooSmall = lengths.findIndex((length, index) => !fixed.has(index) && length < minLength);

    if (tooSmall === -1) break;

    fixed.add(tooSmall);
  }

  return lengths;
};

export const getDonutSegments = (items: ICommunicationTypeStat[]): IDonutChart => {
  const visibleItems = items.filter((item) => item.count > 0);

  if (!visibleItems.length) return { segments: [], seam: null };

  const lengths = getLengths(
    visibleItems.map((item) => item.count),
    DONUT_CIRCUMFERENCE,
    Math.min(MIN_VISIBLE_LENGTH, DONUT_CIRCUMFERENCE / visibleItems.length),
  );

  let accumulated = 0;

  const segments = visibleItems.map((item, index) => {
    const length = lengths[index];
    const start = accumulated;
    const end = start + length;

    accumulated = end;

    return {
      ...item,
      dashArray: `${length} ${DONUT_CIRCUMFERENCE - length}`,
      dashOffset: -start,
      label: getPoint((start + end) / 2 + DONUT_CAP),
    };
  });

  const last = segments[segments.length - 1];
  const seam = segments.length > 1
    ? {
      ...last,
      dashArray: `${SEAM_LENGTH} ${DONUT_CIRCUMFERENCE - SEAM_LENGTH}`,
      dashOffset: -(DONUT_CIRCUMFERENCE - SEAM_LENGTH),
    }
    : null;

  return {
    segments: [...segments].reverse(),
    seam,
  };
};
