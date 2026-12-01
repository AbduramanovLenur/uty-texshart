const formatter = new Intl.NumberFormat('ru-RU');

const GROUP_SEPARATOR = ' ';

export const formatNumber = (value: number): string => {
  return formatter
    .formatToParts(value)
    .map((part) => (part.type === 'group' ? GROUP_SEPARATOR : part.value))
    .join('');
};
