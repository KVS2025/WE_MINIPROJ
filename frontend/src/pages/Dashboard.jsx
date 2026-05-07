import ChartPanel from '../components/ChartPanel';
import PremiumWatchlistPanel from '../components/PremiumWatchlistPanel';
import PortfolioPanel from '../components/PortfolioPanel';
import HeatmapWidget from '../components/HeatmapWidget';
import PremiumNewsFeed from '../components/PremiumNewsFeed';
import AIInsightsWidget from '../components/AIInsightsWidget';
import TrendingChips from '../components/TrendingChips';
import { useAppContext } from '../context/AppContext';
import LoadingSpinner from '../components/LoadingSpinner';

const Dashboard = () => {
  const { loading } = useAppContext();
  if (loading) return <LoadingSpinner />;

  return (
    <div className="dashboard-grid">
      <div className="grid-span-8">
        <ChartPanel />
        <HeatmapWidget />
      </div>
      <div className="grid-span-4">
        <PremiumWatchlistPanel />
        <AIInsightsWidget />
        <TrendingChips />
        <PremiumNewsFeed />
      </div>
      <div className="grid-span-12">
        <PortfolioPanel />
      </div>
    </div>
  );
};

export default Dashboard;
