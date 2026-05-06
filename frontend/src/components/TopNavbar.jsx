import { motion } from 'framer-motion';
import { FiActivity, FiBell, FiSettings, FiSearch } from 'react-icons/fi';
import { useAppContext } from '../context/AppContext';

const navItems = [
  { label: 'Dashboard', path: '/' },
  { label: 'Watchlist', path: '/watchlist' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Market Trends', path: '/trends' },
  { label: 'Trading Simulator', path: '/simulator' },
  { label: 'News', path: '/news' },
  { label: 'Settings', path: '/settings' }
];

const TopNavbar = () => {
  const { theme, setTheme } = useAppContext();
  return (
    <motion.header className="top-navbar" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="logo-block">
        <div className="brand-mark">TT</div>
        <div>
          <h1>TradeSphere</h1>
          <p>Premium trading dashboard</p>
        </div>
      </div>
      <div className="top-actions">
        <button type="button" className="icon-button">
          <FiSearch size={18} />
        </button>
        <button type="button" className="icon-button">
          <FiBell size={18} />
        </button>
        <button type="button" className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <FiActivity size={18} /> : <FiSettings size={18} />} {theme === 'dark' ? 'Live Dark' : 'Day Mode'}
        </button>
      </div>
    </motion.header>
  );
};

export default TopNavbar;
