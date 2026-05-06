import { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';

const HeatmapWidget = () => {
  const { ticker } = useAppContext();
  const tiles = useMemo(() => ticker.slice(0, 8).map((item, index) => ({
    ...item,
    weight: 1 + Math.abs(item.change) / 2,
    color: item.change >= 0 ? 'rgba(34,208,127,0.18)' : 'rgba(255,92,141,0.18)'
  })), [ticker]);

  return (
    <section className="panel heatmap-panel">
      <div className="panel-heading">
        <div>
          <h2>Market Heatmap</h2>
          <p>Sector momentum, gainers and losers at a glance.</p>
        </div>
        <span className="badge">Live</span>
      </div>
      <div className="heatmap-grid">
        {tiles.map((item) => (
          <div key={item.symbol} className="heatmap-tile" style={{ background: item.color, flexGrow: item.weight }}>
            <strong>{item.symbol}</strong>
            <span>{item.name}</span>
            <div className={item.change >= 0 ? 'trend-positive' : 'trend-negative'}>{item.change >= 0 ? '+' : ''}{item.change}%</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeatmapWidget;
