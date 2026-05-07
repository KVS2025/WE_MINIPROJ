import { motion, Reorder } from 'framer-motion';
import { useState } from 'react';
import { FiPlus, FiX, FiTrendingUp, FiTrendingDown, FiActivity } from 'react-icons/fi';
import { useAppContext } from '../context/AppContext';

const PremiumWatchlistPanel = () => {
  const { watchlist, ticker, createWatchlistItem, removeWatchlistItem, setActiveSymbol } = useAppContext();
  const [items, setItems] = useState(watchlist);
  const [symbol, setSymbol] = useState('');
  const [name, setName] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleAddItem = (e) => {
    e.preventDefault();
    if (symbol.trim()) {
      createWatchlistItem({ symbol, name: name || symbol, tags: ['Watch'] });
      setSymbol('');
      setName('');
    }
  };

  const getTickerData = (sym) => {
    return ticker.find(t => t.symbol === sym) || null;
  };

  const handleRemove = (sym, e) => {
    e.stopPropagation();
    removeWatchlistItem(sym);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <motion.div
      className="panel premium-watchlist-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Premium Header */}
      <div className="watchlist-premium-header">
        <div className="header-left">
          <div className="header-icon-group">
            <FiActivity className="header-icon" />
            <h2>Smart Watchlist</h2>
          </div>
          <motion.div className="live-indicator">
            <span className="pulse-dot" />
            <span>Live Updates</span>
          </motion.div>
        </div>
        <div className="header-stats">
          <span className="stat-chip">
            <FiTrendingUp /> {watchlist.filter(item => {
              const data = getTickerData(item.symbol);
              return data && data.change >= 0;
            }).length} Gainers
          </span>
        </div>
      </div>

      {/* Add Form */}
      <motion.form
        className={`watchlist-add-form ${isExpanded ? 'expanded' : ''}`}
        onSubmit={handleAddItem}
        initial={{ height: 0 }}
        animate={{ height: isExpanded ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="form-inputs">
          <input
            type="text"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            placeholder="Enter symbol (e.g. TCS.BSE)"
            className="form-input"
            autoFocus
          />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Company name (optional)"
            className="form-input"
          />
          <button type="submit" className="form-submit">
            <FiPlus /> Add
          </button>
        </div>
      </motion.form>

      {/* Add Button */}
      <motion.button
        className="watchlist-add-button"
        onClick={() => setIsExpanded(!isExpanded)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <FiPlus /> Add to Watchlist
      </motion.button>

      {/* Watchlist Items */}
      <motion.div
        className="watchlist-premium-items"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {watchlist.length > 0 ? (
          watchlist.map((item, idx) => {
            const tickerData = getTickerData(item.symbol);
            const isPositive = tickerData && tickerData.change >= 0;
            const price = tickerData?.price || 0;
            const change = tickerData?.change || 0;

            return (
              <motion.button
                key={item.symbol}
                className={`watchlist-premium-card ${isPositive ? 'bullish' : 'bearish'}`}
                variants={itemVariants}
                onClick={() => setActiveSymbol(item.symbol)}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Card Background Glow */}
                <div className="card-glow" />

                {/* Left Section - Symbol & Name */}
                <div className="card-left">
                  <div className="card-icon">{item.symbol.charAt(0)}</div>
                  <div className="card-info">
                    <h4>{item.symbol}</h4>
                    <p>{item.name}</p>
                  </div>
                </div>

                {/* Middle Section - Price & Change */}
                <div className="card-middle">
                  <span className="price-value">₹{price.toFixed(2)}</span>
                  <motion.div
                    className={`change-badge ${isPositive ? 'up' : 'down'}`}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {isPositive ? <FiTrendingUp /> : <FiTrendingDown />}
                    {isPositive ? '+' : ''}{change.toFixed(2)}%
                  </motion.div>
                </div>

                {/* Volume Indicator */}
                <div className="card-volume">
                  <span className="volume-label">Vol</span>
                  <motion.div
                    className="volume-bar"
                    initial={{ height: 0 }}
                    animate={{ height: '24px' }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  />
                </div>

                {/* Remove Button */}
                <motion.button
                  className="card-remove"
                  onClick={(e) => handleRemove(item.symbol, e)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FiX />
                </motion.button>
              </motion.button>
            );
          })
        ) : (
          <motion.div className="watchlist-empty" variants={itemVariants}>
            <p>✨ Start building your watchlist to track your favorite stocks</p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default PremiumWatchlistPanel;
