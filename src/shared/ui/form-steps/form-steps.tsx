import type { FC } from 'react';
import { Steps, type StepsProps } from 'antd';
import cn from 'classnames';

import styles from './form-steps.module.scss';

interface IProps {
  items: StepsProps['items'];
  current: number;
  onChange?: (value: number) => void;
}

const FormSteps: FC<IProps> = ({
  items,
  current,
  onChange,
}) => {
  return (
    <Steps
      classNames={{
        root: cn(styles['form-steps']),
        item: cn(styles['form-steps__item']),
      }}
      type='panel'
      current={current}
      onChange={onChange}
      items={items}
    />
  );
};

export default FormSteps;
