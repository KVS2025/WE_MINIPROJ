import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const filters = ['All', 'Stocks', 'Crypto', 'Forex', 'Economy', 'Tech', 'Earnings', 'Commodity'];

const NewsFeed = () => {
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
  const sideNews = filteredNews.slice(1, 5);

  return (
    <motion.section className="panel news-panel" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
      <div className="panel-heading news-panel-heading">
        <div>
          <h2>AI Market News Hub</h2>
          <p>Premium financial alerts, sentiment, and market impact in one place.</p>
        </div>
        <span className="badge news-badge">Live</span>
      </div>

      <div className="filter-bar">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search news, stocks or sectors"
          className="search-input"
        />
        <div className="filter-chips">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`filter-chip ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="news-grid">
        {featured ? (
          <motion.article className="news-hero" layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <div className="hero-thumb" style={{ backgroundImage: `url(${featured.image})` }}>
              <span className="hero-pill">Breaking</span>
            </div>
            <div className="hero-content">
              <div className="hero-meta">
                <span className="source-icon">{featured.source[0]}</span>
                <div>
                  <p>{featured.source}</p>
                  <span>{featured.timestamp}</span>
                </div>
              </div>
              <h3>{featured.title}</h3>
              <div className="hero-footer">
                <div className={`sentiment-chip ${featured.sentiment.toLowerCase()}`}>{featured.sentiment}</div>
                <span className="impact-chip">Impact: {featured.impact}</span>
                <span className="category-chip">{featured.category}</span>
              </div>
            </div>
          </motion.article>
        ) : null}

        <div className="news-list-right">
          {sideNews.map((item) => (
            <motion.article key={item.title} className="news-mini-card" whileHover={{ y: -4 }}>
              <div className="mini-thumb" style={{ backgroundImage: `url(${item.image})` }}>
                <span className={`mini-sentiment ${item.sentiment.toLowerCase()}`}>{item.sentiment}</span>
              </div>
              <div className="mini-content">
                <div className="mini-tags">
                  <span className="tag-chip">{item.category}</span>
                  {item.tags?.slice(0, 2).map((tag) => (
                    <span key={tag} className="tag-chip small">{tag}</span>
                  ))}
                </div>
                <h4>{item.title}</h4>
                <div className="mini-meta">
                  <span>{item.source}</span>
                  <span>{item.timestamp}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default NewsFeed;
