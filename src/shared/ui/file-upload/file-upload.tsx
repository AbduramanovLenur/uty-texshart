import type { FC } from 'react';
import { Button } from 'antd';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import UploadDropzone from '../upload-dropzone/upload-dropzone';
import PreviewFile from '../preview-file/preview-file';

import { IconFilePlusAlt } from '@shared/assets';
import { useFileDialog } from '@shared/lib';
import { getPreviewFile, isAcceptedFile } from '@shared/utils';

import styles from './file-upload.module.scss';

interface IProps {
  value?: File[];
  onChange?: (files: File[]) => void;
  isMultiple?: boolean;
  accept?: string;
  className?: string;
}

const FileUpload: FC<IProps> = ({
  value = [],
  onChange,
  isMultiple = false,
  accept = '.doc,.docx,.pdf',
  className,
}) => {
  const { t } = useTranslation();

  const handleSelect = (selectedFiles: File[]) => {
    const acceptedFiles = selectedFiles.filter((file) => isAcceptedFile(file, accept));

    if (acceptedFiles.length === 0) return;

    onChange?.(isMultiple ? [...value, ...acceptedFiles] : [acceptedFiles[0]]);
  };

  const handleRemove = (fileToRemove: File) => {
    onChange?.(value.filter((file) => file !== fileToRemove));
  };

  const { inputRef, openDialog, handleInputChange } = useFileDialog(handleSelect);

  return (
    <div className={cn(styles['file-upload'], className)}>
      <input
        ref={inputRef}
        type='file'
        accept={accept}
        multiple={isMultiple}
        style={{ display: 'none' }}
        onChange={handleInputChange}
      />
      {value.length === 0 ? (
        <UploadDropzone
          title={t('fileUpload.dropzoneTitle')}
          subtitle={t('fileUpload.dropzoneSubtitle')}
          buttonText={t('fileUpload.add')}
          buttonIcon={<IconFilePlusAlt />}
          onOpen={openDialog}
          onDrop={handleSelect}
        />
      ) : (
        <div className={cn(styles['file-upload__list'])}>
          {value.map((file) => (
            <PreviewFile
              key={`${file.name}-${file.size}-${file.lastModified}`}
              file={getPreviewFile(file)}
              isDelete
              onDelete={() => handleRemove(file)}
            />
          ))}
          {isMultiple && (
            <Button
              className={cn(styles['file-upload__add'])}
              type='primary'
              htmlType='button'
              size='large'
              icon={<IconFilePlusAlt />}
              onClick={openDialog}
            >
              {t('fileUpload.add')}
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
