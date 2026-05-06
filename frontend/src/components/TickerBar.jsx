import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiArrowDownRight } from 'react-icons/fi';
import { useAppContext } from '../context/AppContext';

const TickerBar = () => {
  const { ticker, setActiveSymbol } = useAppContext();
  const items = useMemo(() => ticker.concat(ticker), [ticker]);

  return (
    <div className="ticker-shell">
      <div className="ticker-header">
        <span className="ticker-title">LIVE MARKET TAPE</span>
        <div className="ticker-pill">Trending • Most Active • Top Gainers</div>
      </div>
      <div className="ticker-track">
        <motion.div
          className="ticker-items"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          whileHover={{ scale: 1.002 }}
        >
          {items.map((item, index) => {
            const positive = item.change >= 0;
            return (
              <button
                key={`${item.symbol}-${index}`}
                type="button"
                className={`ticker-card ${positive ? 'ticker-positive' : 'ticker-negative'}`}
                onClick={() => setActiveSymbol(item.symbol)}
              >
                <div className="ticker-card-top">
                  <div>
                    <span className="ticker-symbol">{item.symbol}</span>
                    <strong className="ticker-name">{item.name}</strong>
                  </div>
                  <span className={`ticker-move ${positive ? 'up' : 'down'}`}>
                    {positive ? <FiArrowUpRight /> : <FiArrowDownRight />} {positive ? '+' : ''}{item.change}%
                  </span>
                </div>
                <div className="ticker-card-mid">
                  <span className="ticker-price">{item.price ? item.price.toFixed(2) : '—'}</span>
                  <span className="ticker-label">{item.label || 'Market'}</span>
                </div>
              </button>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default TickerBar;
