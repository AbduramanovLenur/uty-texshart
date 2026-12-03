import { useEffect, useRef, useState, type FC } from 'react';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import CircleProgress from './circle-progress';
import UploadDropzone from '../upload-dropzone/upload-dropzone';
import {
  THUMB_SIZE,
  UPLOAD_PROGRESS_INTERVAL,
  UPLOAD_PROGRESS_MAX,
  UPLOAD_PROGRESS_STEP,
} from './model/constants/upload';
import type { IImagePreview } from './model/types/image-preview';

import { IconBigPlus, IconPlusImage, IconSmallClose } from '@shared/assets';
import { useFileDialog } from '@shared/lib';
import { isAcceptedFile } from '@shared/utils';

import styles from './image-upload.module.scss';

interface IProps {
  value?: File[];
  onChange?: (files: File[]) => void;
  accept?: string;
  className?: string;
}

const ImageUpload: FC<IProps> = ({
  value = [],
  onChange,
  accept = '.jpg,.jpeg,.png',
  className,
}) => {
  const { t } = useTranslation();
  const [previews, setPreviews] = useState<IImagePreview[]>([]);
  const intervalsRef = useRef(new Set<ReturnType<typeof setInterval>>());

  const visiblePreviews = previews.filter(({ file }) => value.includes(file));

  useEffect(() => {
    const intervals = intervalsRef.current;

    return () => intervals.forEach(clearInterval);
  }, []);

  const startProgress = (file: File) => {
    let percent = 0;

    const intervalId = setInterval(() => {
      percent = Math.min(percent + UPLOAD_PROGRESS_STEP, UPLOAD_PROGRESS_MAX);
      setPreviews((prev) => prev.map((preview) => (preview.file === file ? { ...preview, percent } : preview)));

      if (percent === UPLOAD_PROGRESS_MAX) {
        clearInterval(intervalId);
        intervalsRef.current.delete(intervalId);
      }
    }, UPLOAD_PROGRESS_INTERVAL);

    intervalsRef.current.add(intervalId);
  };

  const handleSelect = (files: File[]) => {
    const images = files.filter((file) => isAcceptedFile(file, accept) || file.type.startsWith('image/'));

    if (images.length === 0) return;

    setPreviews((prev) => [
      ...prev,
      ...images.map((file) => ({ file, url: URL.createObjectURL(file), percent: 0 })),
    ]);
    onChange?.([...value, ...images]);
    images.forEach(startProgress);
  };

  const handleRemove = (file: File) => {
    setPreviews((prev) => prev.filter((preview) => preview.file !== file));
    onChange?.(value.filter((item) => item !== file));
  };

  const { inputRef, openDialog, handleInputChange } = useFileDialog(handleSelect);

  return (
    <div className={cn(styles['image-upload'], className)}>
      <input
        ref={inputRef}
        type='file'
        accept={accept}
        multiple
        style={{ display: 'none' }}
        onChange={handleInputChange}
      />
      {visiblePreviews.length === 0 ? (
        <UploadDropzone
          title={t('imageUpload.dropzoneTitle')}
          subtitle={t('imageUpload.dropzoneSubtitle')}
          buttonText={t('imageUpload.add')}
          buttonIcon={<IconPlusImage />}
          onOpen={openDialog}
          onDrop={handleSelect}
        />
      ) : (
        <div className={cn(styles['image-upload__list'])}>
          {visiblePreviews.map(({ file, url, percent }) => (
            <div key={url} className={cn(styles['image-upload__item'])}>
              <img
                className={cn(styles['image-upload__thumb'])}
                src={url}
                alt={file.name}
                width={THUMB_SIZE}
                height={THUMB_SIZE}
              />
              {percent < UPLOAD_PROGRESS_MAX ? (
                <div className={cn(styles['image-upload__overlay'])}>
                  <CircleProgress percent={percent} />
                </div>
              ) : (
                <button
                  className={cn(styles['image-upload__remove'])}
                  type='button'
                  title={t('imageUpload.remove')}
                  onClick={() => handleRemove(file)}
                >
                  <IconSmallClose />
                </button>
              )}
            </div>
          ))}
          <button
            className={cn(styles['image-upload__add'])}
            type='button'
            title={t('imageUpload.add')}
            onClick={openDialog}
          >
            <IconBigPlus />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
