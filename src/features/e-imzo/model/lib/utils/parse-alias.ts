import type { TEImzoAlias } from '../../types/e-imzo';

export const parseAlias = (alias: string): TEImzoAlias => {
  return Object.fromEntries(
    alias.split(',').map((part) => {
      const separatorIndex = part.indexOf('=');

      return [part.slice(0, separatorIndex).trim(), part.slice(separatorIndex + 1).trim()];
    }),
  );
};
