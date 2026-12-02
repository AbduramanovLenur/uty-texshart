export const toTitleCase = (value: string): string => {
  return value.replace(/(^|\s)\S/g, (letter) => letter.toUpperCase());
};
