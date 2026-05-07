import { motion } from 'framer-motion';

const TrendingChips = () => {
  const trendingTopics = [
    { tag: 'NIFTY 50', icon: '📈', trend: 'up' },
    { tag: 'AI Stocks', icon: '🤖', trend: 'up' },
    { tag: 'Fed Rates', icon: '🏦', trend: 'down' },
    { tag: 'Bitcoin', icon: '₿', trend: 'up' },
    { tag: 'Green Energy', icon: '⚡', trend: 'up' },
    { tag: 'Earnings', icon: '📊', trend: 'stable' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.3
      }
    }
  };

  const chipVariants = {
    hidden: { opacity: 0, scale: 0.6, y: 10 },
    visible: { opacity: 1, scale: 1, y: 0 }
  };

  return (
    <motion.div
      className="trending-chips-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <h4 className="trending-title">Trending Now</h4>
      <motion.div className="trending-chips-grid" layout>
        {trendingTopics.map((topic) => (
          <motion.button
            key={topic.tag}
            className={`trending-chip ${topic.trend}`}
            variants={chipVariants}
            whileHover={{
              scale: 1.12,
              boxShadow: '0 8px 24px rgba(79, 125, 255, 0.3)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="chip-icon">{topic.icon}</span>
            <span className="chip-text">{topic.tag}</span>
            <span className={`chip-indicator ${topic.trend}`} />
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default TrendingChips;
