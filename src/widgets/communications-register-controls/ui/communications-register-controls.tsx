import type { FC } from 'react';
import cn from 'classnames';
import { Button, Checkbox, Select, type CheckboxProps } from 'antd';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { getPeriodOptions } from '../model/lib/utils/get-period-options';

import {
  CommunicationRegisterFilterKeys,
  type TCommunicationRegisterFilterKey,
} from '@entities/communication-register';
import { IconDownArrow, IconDownload, IconFromBracket, IconPlus } from '@shared/assets';
import type { THandleFilterChange, TPeriod, TTableFilterState } from '@shared/types';
import { Periods, routes } from '@shared/config';

import styles from './communications-register-controls.module.scss';

interface IProps {
  filters: TTableFilterState<TCommunicationRegisterFilterKey>;
  onFilterChange: THandleFilterChange<TCommunicationRegisterFilterKey>;
  className?: string;
}

const CommunicationsRegisterControls: FC<IProps> = ({
  filters,
  onFilterChange,
  className,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const periodOptions = getPeriodOptions(t);

  const isNoTechSpec = Boolean(filters[CommunicationRegisterFilterKeys.NO_TECHNICAL_SPECIFICATION]?.[0]);
  const currentPeriod =
    (filters[CommunicationRegisterFilterKeys.PERIOD]?.[0] as TPeriod) ||
    Periods.CURRENT_MONTH;

  const handleNoTechnicalSpecificationChange: CheckboxProps['onChange'] = (event) => {
    onFilterChange(
      CommunicationRegisterFilterKeys.NO_TECHNICAL_SPECIFICATION,
      event.target.checked ? [true] : null,
    );
  };

  const handlePeriodChange = (value: TPeriod) => {
    onFilterChange(CommunicationRegisterFilterKeys.PERIOD, [value]);
  };

  const handleCreate = () => {
    navigate(routes.CREATE_COMMUNICATION_REGISTER());
  };

  return (
    <div className={cn(styles['communications-register-controls'], className)}>
      <Checkbox
        className={cn(styles['communications-register-controls__checkbox'], 'form-checkbox')}
        checked={isNoTechSpec}
        onChange={handleNoTechnicalSpecificationChange}
      >
        {t('communicationsRegister.noTechnicalSpecification')}
      </Checkbox>
      <Select
        className={cn(styles['communications-register-controls__select'])}
        value={currentPeriod}
        onChange={handlePeriodChange}
        suffixIcon={<IconDownArrow />}
        options={periodOptions}
      />
      <Button
        className={cn(styles['communications-register-controls__action-btn'])}
        type='default'
        icon={<IconDownload />}
      >
        {t('actions.download')}
      </Button>
      <Button
        className={cn(styles['communications-register-controls__action-btn'])}
        type='default'
        icon={<IconFromBracket />}
      >
        {t('actions.import')}
      </Button>
      <Button
        className={cn(styles['communications-register-controls__create'], 'create-btn')}
        type='primary'
        icon={<IconPlus />}
        onClick={handleCreate}
      >
        {t('communicationsRegister.create')}
      </Button>
    </div>
  );
};

export default CommunicationsRegisterControls;
