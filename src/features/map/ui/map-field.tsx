import type { FC } from 'react';
import { Form } from 'antd';
import { useTranslation } from 'react-i18next';
import cn from 'classnames';

import Map from './map';
import { validateCoordinates } from '../model/lib/helpers/validators';

import styles from './map-field.module.scss';

const { Item } = Form;

interface IProps {
  name: string;
  isActive?: boolean;
}

const MapField: FC<IProps> = ({
  name,
  isActive = true,
}) => {
  const { t } = useTranslation();

  return (
    <Item
      className={cn(styles['map-field'])}
      name={name}
      rules={isActive ? [{ required: true, validator: validateCoordinates(t) }] : []}
    >
      <Map />
    </Item>
  );
};

export default MapField;
