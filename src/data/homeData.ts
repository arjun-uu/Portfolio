import { IconType } from 'react-icons';
import { FiFolder, FiGithub, FiCode } from 'react-icons/fi';
import { FaRocket } from 'react-icons/fa';
import { siteConfig } from '../constants/site';

export type StatAccent = 'primary' | 'secondary' | 'purple' | 'orange';

export interface HomeStatItem {
  id: string;
  label: string;
  count: string;
  unit?: string;
  subLabel: string;
  subLabelAccent?: boolean;
  icon: IconType;
  accent: StatAccent;
  to?: string;
  href?: string;
}

export const homeStatsData: HomeStatItem[] = [
  {
    id: 'projects',
    label: 'Projects',
    count: '18',
    subLabel: '+5 this year',
    subLabelAccent: true,
    icon: FiFolder,
    accent: 'secondary',
    to: '/projects',
  },
  {
    id: 'contributions',
    label: 'Contributions',
    count: '1,280',
    subLabel: 'This year',
    icon: FiGithub,
    accent: 'primary',
    href: siteConfig.github,
  },
  {
    id: 'experience',
    label: 'Experience',
    count: '2+',
    unit: 'yrs',
    subLabel: 'Software Engineer',
    icon: FiCode,
    accent: 'purple',
    to: '/experience',
  },
  {
    id: 'tech-stack',
    label: 'Tech Stack',
    count: '12+',
    subLabel: 'Technologies',
    icon: FaRocket,
    accent: 'orange',
    to: '/skills',
  },
];
