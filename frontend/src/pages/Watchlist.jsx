import { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const Watchlist = () => {
  const { watchlist, createWatchlistItem, removeWatchlistItem, setActiveSymbol } = useAppContext();
  const [symbol, setSymbol] = useState('TCS.BSE');
  const [name, setName] = useState('Tata Consultancy');

  return (
    <section className="panel page-panel">
      <div className="panel-heading">
        <div>
          <h2>Watchlist</h2>
          <p>Create and manage your live stock radar.</p>
        </div>
      </div>
      <div className="page-actions">
        <div className="form-inline">
          <input value={symbol} onChange={(e) => setSymbol(e.target.value)} placeholder="Symbol" />
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Stock name" />
          <button type="button" onClick={() => createWatchlistItem({ symbol, name, tags: ['Favorite'] })}>Add symbol</button>
        </div>
      </div>
      <div className="watchlist-grid page-list">
        {watchlist.map((item) => (
          <article key={item.symbol} className="watchlist-entry" onClick={() => setActiveSymbol(item.symbol)}>
            <div>
              <strong>{item.symbol}</strong>
              <p>{item.name}</p>
            </div>
            <div className="entry-actions">
              <button type="button" onClick={(e) => { e.stopPropagation(); removeWatchlistItem(item.symbol); }}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Watchlist;
