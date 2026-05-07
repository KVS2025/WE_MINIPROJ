import { motion } from 'framer-motion';
import { FiTrendingUp, FiAlertCircle, FiZap, FiBarChart2 } from 'react-icons/fi';

const AIInsightsWidget = () => {
  const insights = {
    bullishSentiment: 68,
    fearGreedIndex: 72,
    volatilityScore: 35,
    topSectors: [
      { name: 'Tech', score: 85 },
      { name: 'Finance', score: 72 },
      { name: 'Energy', score: 58 }
    ],
    topDiscussed: ['NIFTY', 'TSLA', 'AAPL']
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <motion.div
      className="ai-insights-widget"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="insights-header">
        <div className="insights-title">
          <FiZap className="insights-icon" />
          <h3>AI Market Insights</h3>
          <span className="live-pulse">Live</span>
        </div>
      </div>

      <motion.div className="insights-grid" variants={itemVariants}>
        {/* Bullish Sentiment */}
        <div className="insight-card sentiment-card">
          <div className="insight-label">
            <FiTrendingUp />
            Bullish Sentiment
          </div>
          <div className="sentiment-display">
            <div className="sentiment-percentage">{insights.bullishSentiment}%</div>
            <div className="sentiment-bar">
              <motion.div
                className="sentiment-fill bullish"
                initial={{ width: 0 }}
                animate={{ width: `${insights.bullishSentiment}%` }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>
            <span className="sentiment-text">Strong buying pressure</span>
          </div>
        </div>

        {/* Fear & Greed Index */}
        <div className="insight-card fear-greed-card">
          <div className="insight-label">
            <FiAlertCircle />
            Fear & Greed
          </div>
          <div className="fear-greed-display">
            <div className="greed-gauge">
              <motion.div
                className="gauge-fill"
                initial={{ transform: 'rotate(-90deg)' }}
                animate={{ transform: `rotate(calc(-90deg + ${insights.fearGreedIndex * 1.8}deg))` }}
                transition={{ duration: 1, delay: 0.3 }}
              />
              <span className="gauge-value">{insights.fearGreedIndex}</span>
            </div>
            <span className="gauge-label">Greed Zone</span>
          </div>
        </div>

        {/* Volatility Score */}
        <div className="insight-card volatility-card">
          <div className="insight-label">
            <FiBarChart2 />
            Market Volatility
          </div>
          <div className="volatility-display">
            <div className="volatility-percentage">{insights.volatilityScore}%</div>
            <div className="volatility-bar">
              <motion.div
                className="volatility-fill"
                initial={{ width: 0 }}
                animate={{ width: `${insights.volatilityScore}%` }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>
            <span className="volatility-text">Low-Medium range</span>
          </div>
        </div>
      </motion.div>

      {/* Top Sectors */}
      <motion.div className="insights-section sectors-section" variants={itemVariants}>
        <h4>Top Trending Sectors</h4>
        <div className="sectors-list">
          {insights.topSectors.map((sector, idx) => (
            <motion.div
              key={sector.name}
              className="sector-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + idx * 0.1 }}
            >
              <span className="sector-name">{sector.name}</span>
              <div className="sector-bar">
                <motion.div
                  className="sector-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${sector.score}%` }}
                  transition={{ duration: 0.8, delay: 0.4 + idx * 0.1 }}
                />
              </div>
              <span className="sector-score">{sector.score}%</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Top Discussed Stocks */}
      <motion.div className="insights-section discussed-section" variants={itemVariants}>
        <h4>Most Discussed Assets</h4>
        <div className="discussed-list">
          {insights.topDiscussed.map((asset, idx) => (
            <motion.button
              key={asset}
              className="discussed-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + idx * 0.1 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              #{asset}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AIInsightsWidget;
