import type { IPreviewFile } from '@shared/types';

import { formatFileSize } from './format-file-size';

export const getPreviewFile = (file: File): IPreviewFile => ({
  name: file.name.substring(0, file.name.lastIndexOf('.')) || file.name,
  size: formatFileSize(file.size),
  extensionFile: file.name.split('.').pop()?.toUpperCase() ?? 'FILE',
  url: '',
});
