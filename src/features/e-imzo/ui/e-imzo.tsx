import { Select } from 'antd';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import { IconDownArrow } from '@shared/assets';

import { useCertificates } from '../model/query/queries';

import CertificateCard from './certificate-card';
import styles from './e-imzo.module.scss';

interface IProps {
  className?: string;
  value?: string;
  onChange?: (value: string | undefined) => void;
}

const EImzo: FC<IProps> = ({ className, value, onChange }) => {
  const { t } = useTranslation();
  const { data: options = [], isFetching, isError, refetch } = useCertificates();

  const handleOpenChange = (open: boolean) => {
    if (open && isError) {
      refetch();
    }
  };

  return (
    <Select
      classNames={{
        root: cn(styles['e-imzo__select'], className),
        popup: {
          root: cn(styles['e-imzo__popup']),
          list: cn(styles['e-imzo__popup-list']),
          listItem: cn(styles['e-imzo__popup-item']),
        },
      }}
      value={value}
      onChange={onChange}
      options={options}
      loading={isFetching}
      onOpenChange={handleOpenChange}
      optionRender={(option) => <CertificateCard option={option.data} />}
      suffixIcon={<IconDownArrow />}
      placeholder={t('authentication.eImzo.chooseKey')}
      notFoundContent={isError ? (
        <div className={cn(styles['e-imzo__not-running'])}>
          {t('authentication.eImzo.notRunning')}
        </div>
      ) : undefined}
      virtual={false}
      allowClear
    />
  );
};

export default EImzo;
