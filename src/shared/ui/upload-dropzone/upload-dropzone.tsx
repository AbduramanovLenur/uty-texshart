import { useState, type DragEvent, type FC, type ReactNode } from 'react';
import { Button } from 'antd';
import cn from 'classnames';

import { IconUpload } from '@shared/assets';

import styles from './upload-dropzone.module.scss';

interface IProps {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonIcon: ReactNode;
  onOpen: () => void;
  onDrop: (files: File[]) => void;
}

const UploadDropzone: FC<IProps> = ({
  title,
  subtitle,
  buttonText,
  buttonIcon,
  onOpen,
  onDrop,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    if (e.dataTransfer.files.length > 0) {
      onDrop(Array.from(e.dataTransfer.files));
    }
  };

  return (
    <>
      <div
        className={cn(styles['upload-dropzone__area'], {
          [styles['upload-dropzone__area--dragging']]: isDragging,
        })}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={onOpen}
      >
        <div className={cn(styles['upload-dropzone__icon'])}>
          <IconUpload />
        </div>
        <div className={cn(styles['upload-dropzone__title'])}>
          {title}
        </div>
        <div className={cn(styles['upload-dropzone__subtitle'])}>
          {subtitle}
        </div>
      </div>
      <Button
        className={cn(styles['upload-dropzone__button'])}
        type='primary'
        htmlType='button'
        size='large'
        icon={buttonIcon}
        onClick={onOpen}
      >
        {buttonText}
      </Button>
    </>
  );
};

export default UploadDropzone;
