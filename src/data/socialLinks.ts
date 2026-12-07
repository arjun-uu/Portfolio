import { siteConfig } from '../constants/site';
import { FiGithub, FiLinkedin, FiCode, FiEdit2 } from 'react-icons/fi';
import { IconType } from 'react-icons';

export interface SocialLink {
  name: string;
  url: string;
  icon: IconType;
  handle?: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: siteConfig.github,
    icon: FiGithub,
    handle: '@arjun-uu',
  },
  {
    name: 'LinkedIn',
    url: siteConfig.linkedin,
    icon: FiLinkedin,
    handle: 'in/arjun-uit',
  },
  {
    name: 'LeetCode',
    url: siteConfig.leetcode,
    icon: FiCode,
    handle: 'arjun_uit',
  },
  {
    name: 'Medium',
    url: siteConfig.medium,
    icon: FiEdit2,
    handle: 'blog',
  },
];
