import { useNavigate } from 'react-router-dom';
import { siteConfig } from '../../../constants/site';
import { homeStatsData } from '../../../data/homeData';

export function useHome() {
  const navigate = useNavigate();
  const stats = homeStatsData;

  return {
    navigate,
    stats,
    availability: siteConfig.availability
  };
}
