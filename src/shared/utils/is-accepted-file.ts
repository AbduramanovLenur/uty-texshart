export const isAcceptedFile = (file: File, accept: string): boolean => {
  const extension = `.${file.name.split('.').pop()?.toLowerCase()}`;

  return accept
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .includes(extension);
};
