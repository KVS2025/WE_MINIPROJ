import ChartPanel from '../components/ChartPanel';
import WatchlistPanel from '../components/WatchlistPanel';
import PortfolioPanel from '../components/PortfolioPanel';
import HeatmapWidget from '../components/HeatmapWidget';
import NewsFeed from '../components/NewsFeed';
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
        <WatchlistPanel />
        <NewsFeed />
      </div>
      <div className="grid-span-12">
        <PortfolioPanel />
      </div>
    </div>
  );
};

export default Dashboard;
