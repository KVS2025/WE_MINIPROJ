import { NavLink } from 'react-router-dom';
import { FiHome, FiStar, FiPieChart, FiTrendingUp, FiCpu, FiBookOpen, FiSettings } from 'react-icons/fi';

const items = [
  { label: 'Dashboard', path: '/', icon: FiHome },
  { label: 'Watchlist', path: '/watchlist', icon: FiStar },
  { label: 'Portfolio', path: '/portfolio', icon: FiPieChart },
  { label: 'Market Trends', path: '/trends', icon: FiTrendingUp },
  { label: 'Trading Simulator', path: '/simulator', icon: FiCpu },
  { label: 'News', path: '/news', icon: FiBookOpen },
  { label: 'Settings', path: '/settings', icon: FiSettings }
];

const Sidebar = () => (
  <aside className="sidebar-panel">
    <div className="sidebar-brand">
      <span>⟠</span>
      <strong>TradeSphere</strong>
    </div>
    <nav className="sidebar-nav">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink key={item.path} to={item.path} className="sidebar-link">
            <Icon size={18} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
    <div className="sidebar-footer">
      <p>Terminal live since 2024</p>
    </div>
  </aside>
);

export default Sidebar;
