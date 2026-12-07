import type { FC } from 'react';
import cn from 'classnames';

import { DEFAULT_APPLICATION_COORDINATES } from '../model/constants/coordinates';

import { Map } from '@features/map';

import styles from './application-map.module.scss';

interface IProps {
  coordinates?: [number, number] | null;
}

const ApplicationMap: FC<IProps> = ({ coordinates = DEFAULT_APPLICATION_COORDINATES }) => {
  return (
    <div className={cn(styles['application-map'])}>
      <Map defaultValue={coordinates} readOnly />
    </div>
  );
};

export default ApplicationMap;
