import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const WatchlistPanel = () => {
  const { watchlist, createWatchlistItem, removeWatchlistItem, setActiveSymbol } = useAppContext();
  const [symbol, setSymbol] = useState('TCS.BSE');
  const [name, setName] = useState('Tata Consultancy');

  return (
    <motion.div className="panel watchlist-panel" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
      <div className="panel-heading">
        <div>
          <h2>Smart Watchlist</h2>
          <p>Track your key momentum tickers with live refresh.</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); createWatchlistItem({ symbol, name, tags: ['Focus'] }); }} className="watchlist-form">
          <input value={symbol} onChange={(e) => setSymbol(e.target.value)} placeholder="Symbol e.g. TCS.BSE" />
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name or label" />
          <button type="submit">Add</button>
        </form>
      </div>
      <div className="watchlist-grid">
        {watchlist.length ? watchlist.map((item) => (
          <div key={item.symbol} className="watchlist-card" onClick={() => setActiveSymbol(item.symbol)}>
            <div>
              <strong>{item.symbol}</strong>
              <p>{item.name || 'Market stock'}</p>
            </div>
            <div>
              <span className="badge">{item.tags?.join(' • ') || 'Watch'}</span>
              <button type="button" onClick={(e) => { e.stopPropagation(); removeWatchlistItem(item.symbol); }}>
                Remove
              </button>
            </div>
          </div>
        )) : <p className="muted">Add symbols to your watchlist to see them here.</p>}
      </div>
    </motion.div>
  );
};

export default WatchlistPanel;
