import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiZap, FiTrendingUp } from 'react-icons/fi';
import { useAppContext } from '../context/AppContext';

const filters = ['All', 'Stocks', 'Crypto', 'Forex', 'Economy', 'Tech', 'Earnings', 'Commodity'];

const PremiumNewsFeed = () => {
  const { news } = useAppContext();
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredNews = useMemo(() => {
    return news.filter((item) => {
      const matchCategory = activeFilter === 'All' || item.category === activeFilter;
      const matchSearch = item.title.toLowerCase().includes(search.toLowerCase()) || item.source.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [news, search, activeFilter]);

  const featured = filteredNews[0] || null;
  const sideNews = filteredNews.slice(1, 4);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.section
      className="panel premium-news-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {/* Premium Header */}
      <div className="news-premium-header">
        <div className="header-content">
          <div className="header-title">
            <FiZap className="header-icon" />
            <h2>AI Market News Hub</h2>
          </div>
          <p className="header-subtitle">Real-time market intelligence & sentiment analysis</p>
        </div>
        <motion.div className="live-badge" animate={{ opacity: [0.6, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <span className="pulse" />
          Live
        </motion.div>
      </div>

      {/* Search & Filter Bar */}
      <motion.div className="news-search-filter" variants={itemVariants}>
        <div className="search-wrapper">
          <FiSearch className="search-icon" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search news, stocks or sectors..."
            className="search-box"
          />
        </div>
        <motion.div className="filter-chips-premium" layout>
          {filters.map((filter) => (
            <motion.button
              key={filter}
              className={`filter-chip-premium ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>
      </motion.div>

      {/* Featured Breaking News Hero */}
      {featured ? (
        <motion.article
          className="news-hero-premium"
          variants={itemVariants}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.02 }}
        >
          {/* Hero Background Image */}
          <div className="hero-image-wrapper">
            <img src={featured.image} alt={featured.title} className="hero-image" />
            <div className="hero-overlay" />
            
            {/* Breaking Badge */}
            <motion.div
              className="breaking-badge"
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="badge-pulse" />
              BREAKING
            </motion.div>

            {/* Impact Score */}
            <motion.div className="impact-score">
              <FiTrendingUp />
              <span>Market Impact: {featured.impact}</span>
            </motion.div>
          </div>

          {/* Hero Content */}
          <motion.div className="hero-content-premium">
            <div className="hero-meta-info">
              <div className="source-badge">
                <span className="source-avatar">{featured.source.charAt(0)}</span>
                <div>
                  <p className="source-name">{featured.source}</p>
                  <span className="source-time">{featured.timestamp}</span>
                </div>
              </div>
            </div>

            <h2 className="hero-headline">{featured.title}</h2>

            <div className="hero-tags">
              <motion.span
                className={`sentiment-badge ${featured.sentiment.toLowerCase()}`}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {featured.sentiment}
              </motion.span>
              <span className="category-badge">{featured.category}</span>
              {featured.tags?.slice(0, 2).map((tag) => (
                <span key={tag} className="topic-badge">#{tag}</span>
              ))}
            </div>

            <motion.button className="read-analysis-btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              Read Full Analysis →
            </motion.button>
          </motion.div>
        </motion.article>
      ) : null}

      {/* Compact News Feed */}
      <motion.div className="news-feed-compact" variants={containerVariants}>
        <h4 className="feed-title">Latest Updates</h4>
        <motion.div className="compact-news-list">
          {sideNews.map((item, idx) => (
            <motion.article
              key={item.title}
              className={`compact-news-card ${item.sentiment.toLowerCase()}`}
              variants={itemVariants}
              whileHover={{ x: 8, boxShadow: '0 12px 32px rgba(79, 125, 255, 0.2)' }}
            >
              {/* Card Image */}
              <div className="compact-image">
                <img src={item.image} alt={item.title} />
                <motion.div
                  className={`sentiment-badge-mini ${item.sentiment.toLowerCase()}`}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {item.sentiment === 'Bullish' ? '📈' : item.sentiment === 'Bearish' ? '📉' : '➡️'}
                </motion.div>
              </div>

              {/* Card Content */}
              <div className="compact-content">
                <div className="compact-meta">
                  <span className="source-mini">{item.source}</span>
                  <span className="time-mini">{item.timestamp}</span>
                </div>
                <h3 className="compact-headline">{item.title}</h3>
                <div className="compact-tags">
                  <span className="tag-mini">{item.category}</span>
                  {item.tags?.slice(0, 1).map((tag) => (
                    <span key={tag} className="tag-mini secondary">#{tag}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>

      {/* Market Sentiment Summary */}
      <motion.div className="sentiment-summary" variants={itemVariants}>
        <h4>Market Sentiment</h4>
        <div className="sentiment-stats">
          <motion.div className="sentiment-stat bullish">
            <span>Bullish</span>
            <strong>68%</strong>
          </motion.div>
          <motion.div className="sentiment-stat neutral">
            <span>Neutral</span>
            <strong>22%</strong>
          </motion.div>
          <motion.div className="sentiment-stat bearish">
            <span>Bearish</span>
            <strong>10%</strong>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default PremiumNewsFeed;
