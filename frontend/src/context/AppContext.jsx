import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [ticker, setTicker] = useState([]);
  const [chart, setChart] = useState([]);
  const [news, setNews] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [activeSymbol, setActiveSymbol] = useState('TCS.BSE');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState('dark');

  const loadTicker = async () => {
    try {
      const response = await api.get('/market/ticker');
      setTicker(response.data.ticker || []);
    } catch (err) {
      setError('Unable to load ticker');
    }
  };

  const loadChart = async (symbol = activeSymbol, timeframe = '1D') => {
    try {
      const response = await api.get(`/market/chart/${symbol}`, { params: { timeframe } });
      setChart(response.data.chart || []);
    } catch (err) {
      setError('Unable to load chart');
    }
  };

  const loadNews = async () => {
    try {
      const response = await api.get('/market/news');
      setNews(response.data.news || []);
    } catch (err) {
      setError('Unable to load news');
    }
  };

  const loadWatchlist = async () => {
    try {
      const response = await api.get('/watchlist');
      setWatchlist(response.data.watchlist || []);
    } catch (err) {
      setError('Unable to load watchlist');
    }
  };

  const loadPortfolio = async () => {
    try {
      const response = await api.get('/portfolio');
      setPortfolio(response.data.portfolio || []);
    } catch (err) {
      setError('Unable to load portfolio');
    }
  };

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await Promise.all([loadTicker(), loadNews(), loadWatchlist(), loadPortfolio(), loadChart(activeSymbol)]);
      setLoading(false);
    };
    init();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      loadTicker();
      loadNews();
    }, 14000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!activeSymbol) return;
    loadChart(activeSymbol);
  }, [activeSymbol]);

  const createWatchlistItem = async (payload) => {
    const response = await api.post('/watchlist', payload);
    setWatchlist(response.data.watchlist);
  };

  const removeWatchlistItem = async (symbol) => {
    const response = await api.delete(`/watchlist/${symbol}`);
    setWatchlist(response.data.watchlist);
  };

  const createPortfolioItem = async (payload) => {
    const response = await api.post('/portfolio', payload);
    setPortfolio(response.data.portfolio);
  };

  const removePortfolioItem = async (symbol) => {
    const response = await api.delete(`/portfolio/${symbol}`);
    setPortfolio(response.data.portfolio);
  };

  const value = useMemo(() => ({
    ticker,
    chart,
    news,
    watchlist,
    portfolio,
    activeSymbol,
    setActiveSymbol,
    loading,
    error,
    theme,
    setTheme,
    loadChart,
    createWatchlistItem,
    removeWatchlistItem,
    createPortfolioItem,
    removePortfolioItem
  }), [ticker, chart, news, watchlist, portfolio, activeSymbol, loading, error, theme]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
