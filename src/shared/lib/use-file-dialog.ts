import { useRef, type ChangeEvent } from 'react';

export const useFileDialog = (onSelect: (files: File[]) => void) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const openDialog = () => {
    inputRef.current?.click();
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    onSelect(Array.from(e.target.files ?? []));
    e.target.value = '';
  };

  return { inputRef, openDialog, handleInputChange };
};
