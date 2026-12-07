import { IconType } from 'react-icons';

export interface NavItem {
  id: string;
  name: string;
  path: string;
  icon: IconType;
  badgeKey?: 'projects'; // Dynamic badge counts from data
}

export interface NavGroup {
  id: string;
  name: string;
  icon: IconType;
  defaultOpen?: boolean;
  children: NavItem[];
}

export type NavigationEntry =
  | ({ type: 'link' } & NavItem)
  | ({ type: 'group' } & NavGroup);
