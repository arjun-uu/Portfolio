import {
  FiHome,
  FiCode,
  FiFolder,
  FiBriefcase,
  FiFileText,
  FiMail,
  FiSliders,
  FiBookOpen,
  FiAward,
  FiLayers,
  FiCpu,
  FiUser,
} from 'react-icons/fi';
import { NavigationEntry } from '../types/navigation';

export const navigationItems: NavigationEntry[] = [
  {
    type: 'link',
    id: 'home',
    name: 'Home',
    path: '/',
    icon: FiHome,
  },
  {
    type: 'group',
    id: 'background',
    name: 'Background',
    icon: FiUser,
    defaultOpen: false,
    children: [
      {
        id: 'experience',
        name: 'Experience',
        path: '/experience',
        icon: FiBriefcase,
      },
      {
        id: 'education',
        name: 'Education',
        path: '/education',
        icon: FiBookOpen,
      },
    ],
  },
  {
    type: 'group',
    id: 'showcase',
    name: 'Showcase',
    icon: FiLayers,
    defaultOpen: true,
    children: [
      {
        id: 'projects',
        name: 'Projects',
        path: '/projects',
        icon: FiFolder,
        badgeKey: 'projects',
      },
      {
        id: 'playground',
        name: 'Playground',
        path: '/playground',
        icon: FiSliders,
      },
      {
        id: 'articles',
        name: 'Articles',
        path: '/articles',
        icon: FiFileText,
      },
    ],
  },
  {
    type: 'group',
    id: 'expertise',
    name: 'Expertise',
    icon: FiCpu,
    defaultOpen: false,
    children: [
      {
        id: 'skills',
        name: 'Skills',
        path: '/skills',
        icon: FiCode,
      },
      {
        id: 'certifications',
        name: 'Certifications',
        path: '/certifications',
        icon: FiAward,
      },
    ],
  },
  {
    type: 'link',
    id: 'contact',
    name: 'Contact',
    path: '/contact',
    icon: FiMail,
  },
];
