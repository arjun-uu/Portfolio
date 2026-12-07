import { FiFolder, FiGithub, FiCode } from 'react-icons/fi';
import { FaRocket } from 'react-icons/fa';

export const homeStatsData = [
  {
    label: 'Projects',
    count: '18',
    icon: FiFolder,
    subLabel: '+ 5 this year',
    subLabelClass: 'text-brand-accent-primary font-semibold',
    glowColor: 'secondary' as const,
    color: 'text-brand-accent-secondary',
  },
  {
    label: 'Contributions',
    count: '1,280',
    icon: FiGithub,
    subLabel: 'This year',
    subLabelClass: 'text-slate-500',
    glowColor: 'primary' as const,
    color: 'text-white',
  },
  {
    label: 'Years Experience',
    count: '2+',
    icon: FiCode,
    subLabel: 'Software Engineer',
    subLabelClass: 'text-slate-500',
    glowColor: 'purple' as const,
    color: 'text-brand-accent-purple',
  },
  {
    label: 'Tech Stack',
    count: '12+',
    icon: FaRocket,
    subLabel: 'Technologies',
    subLabelClass: 'text-slate-500',
    glowColor: 'orange' as const,
    color: 'text-brand-accent-orange',
  },
];
