import type { MenuItemType } from 'antd/es/menu/interface';

export type TMenuItem<TRole extends string = string> = MenuItemType & {
  roles?: TRole[];
};

export type TMenuGroup<TRole extends string = string> = {
  key?: string;
  label?: React.ReactNode;
  items: TMenuItem<TRole>[];
  roles?: TRole[];
};
