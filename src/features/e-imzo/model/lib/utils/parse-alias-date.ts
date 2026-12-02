export const parseAliasDate = (value: string): Date => {
  const [date, time = '00:00:00'] = value.split(' ');

  return new Date(`${date.replaceAll('.', '-')}T${time}`);
};
