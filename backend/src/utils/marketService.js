const axios = require('axios');
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 20, checkperiod: 30 });

const COMMON_TICKERS = [
  { symbol: '^NSEI', name: 'NIFTY 50' },
  { symbol: '^NSEBANK', name: 'BANKNIFTY' },
  { symbol: '^BSESN', name: 'SENSEX' },
  { symbol: 'RELIANCE.BSE', name: 'Reliance' },
  { symbol: 'TCS.BSE', name: 'TCS' },
  { symbol: 'INFY.BSE', name: 'Infosys' },
  { symbol: 'HDFCBANK.BSE', name: 'HDFC Bank' },
  { symbol: 'ICICIBANK.BSE', name: 'ICICI Bank' },
  { symbol: 'TATAMOTORS.BSE', name: 'Tata Motors' },
  { symbol: 'ADANIENT.BSE', name: 'Adani Enterprises' },
  { symbol: 'TSLA', name: 'Tesla' },
  { symbol: 'AAPL', name: 'Apple' },
  { symbol: 'NVDA', name: 'Nvidia' },
  { symbol: 'BTCUSD', name: 'Bitcoin' },
  { symbol: 'ETHUSD', name: 'Ethereum' },
  { symbol: 'USDINR', name: 'USD/INR' },
  { symbol: 'EURUSD', name: 'EUR/USD' },
  { symbol: 'XAUUSD', name: 'Gold' },
  { symbol: 'CL=F', name: 'Crude Oil' }
];

const FALLBACK_TICKER = [
  { symbol: '^NSEI', name: 'NIFTY 50', price: 23400.12, change: 0.34, spark: [23380,23390,23410,23400,23420], label: 'Trending' },
  { symbol: '^NSEBANK', name: 'BANKNIFTY', price: 52670.15, change: 0.89, spark: [52480,52550,52600,52650,52670], label: 'Most Active' },
  { symbol: '^BSESN', name: 'SENSEX', price: 78100.63, change: -0.18, spark: [78120,78080,78150,78100,78110], label: 'Market' },
  { symbol: 'RELIANCE.BSE', name: 'Reliance', price: 2645.82, change: 1.42, spark: [2600,2620,2635,2640,2646], label: 'Top Gainer' },
  { symbol: 'TCS.BSE', name: 'TCS', price: 3452.11, change: -0.25, spark: [3470,3460,3455,3450,3452], label: 'Trending' },
  { symbol: 'INFY.BSE', name: 'Infosys', price: 1551.92, change: 0.77, spark: [1535,1540,1548,1550,1552], label: 'Most Active' },
  { symbol: 'HDFCBANK.BSE', name: 'HDFC Bank', price: 1460.24, change: 0.18, spark: [1450,1455,1458,1460,1460], label: 'Top Gainer' },
  { symbol: 'ICICIBANK.BSE', name: 'ICICI Bank', price: 941.11, change: 0.62, spark: [930,936,938,940,941], label: 'Trending' },
  { symbol: 'TATAMOTORS.BSE', name: 'Tata Motors', price: 518.42, change: 2.14, spark: [500,510,515,517,518], label: 'Most Active' },
  { symbol: 'ADANIENT.BSE', name: 'Adani Enterprises', price: 520.90, change: 1.65, spark: [510,515,518,519,521], label: 'Top Gainer' },
  { symbol: 'TSLA', name: 'Tesla', price: 189.70, change: -0.82, spark: [191,190,190.5,190,189.7], label: 'Market' },
  { symbol: 'AAPL', name: 'Apple', price: 180.66, change: 0.54, spark: [179,179.6,180.2,180.5,180.7], label: 'Trending' },
  { symbol: 'NVDA', name: 'Nvidia', price: 129.42, change: 1.89, spark: [126,127,128,129,129.4], label: 'Most Active' },
  { symbol: 'BTCUSD', name: 'Bitcoin', price: 69000.12, change: 0.72, spark: [68500,68750,68880,68950,69000], label: 'Crypto' },
  { symbol: 'ETHUSD', name: 'Ethereum', price: 3500.30, change: 1.04, spark: [3440,3465,3480,3490,3500], label: 'Crypto' },
  { symbol: 'USDINR', name: 'USD/INR', price: 82.40, change: 0.12, spark: [82.20,82.25,82.35,82.30,82.40], label: 'Forex' },
  { symbol: 'EURUSD', name: 'EUR/USD', price: 1.09, change: -0.04, spark: [1.08,1.09,1.095,1.092,1.090], label: 'Forex' },
  { symbol: 'XAUUSD', name: 'Gold', price: 2104.20, change: 0.34, spark: [2090,2095,2100,2102,2104], label: 'Commodity' },
  { symbol: 'CL=F', name: 'Crude Oil', price: 84.12, change: -0.18, spark: [84.5,84.3,84.2,84.1,84.12], label: 'Commodity' }
];

const API_KEY = process.env.ALPHA_VANTAGE_KEY || '';
const baseAlpha = 'https://www.alphavantage.co/query';
let lastUpdate = new Date();

const safeFetch = async (url, params) => {
  try {
    const response = await axios.get(url, { params, timeout: 10000 });
    return response.data;
  } catch (error) {
    console.error('MarketService fetch failed', error.message);
    throw error;
  }
};

const buildSpark = (quote) => {
  if (!quote) return [];
  return [quote - Math.random() * 10, quote - Math.random() * 4, quote, quote + Math.random() * 4, quote + Math.random() * 10].map(v => Number(v.toFixed(2)));
};

const fetchAlphaQuote = async (symbol) => {
  if (!API_KEY) return null;
  const data = await safeFetch(baseAlpha, { function: 'GLOBAL_QUOTE', symbol, apikey: API_KEY });
  const quote = data['Global Quote'];
  if (!quote) return null;
  const price = Number(quote['05. price']);
  const changePercent = Number(quote['10. change percent'].replace('%', ''));
  return { symbol, price, change: changePercent, spark: buildSpark(price) };
};

const refreshTicker = async () => {
  try {
    const results = await Promise.all(COMMON_TICKERS.map(async (item) => {
      const quote = await fetchAlphaQuote(item.symbol);
      return {
        symbol: item.symbol,
        name: item.name,
        price: quote?.price ?? item.fallbackPrice ?? 0,
        change: quote?.change ?? (Math.random() * 2 - 1).toFixed(2),
        spark: quote?.spark ?? buildSpark(100)
      };
    }));
    cache.set('ticker', results);
    lastUpdate = new Date();
    return results;
  } catch (error) {
    const fallback = FALLBACK_TICKER.map(item => ({
      ...item,
      change: item.change,
      spark: item.spark
    }));
    cache.set('ticker', fallback);
    lastUpdate = new Date();
    return fallback;
  }
};

const getTickerData = async () => {
  const cached = cache.get('ticker');
  if (cached) return cached;
  return refreshTicker();
};

const getChartData = async (symbol, timeframe = '1D') => {
  const cacheKey = `chart:${symbol}:${timeframe}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;
  const intervalMap = {
    '1m': '1min',
    '5m': '5min',
    '15m': '15min',
    '1D': '60min',
    '1W': '60min',
    '1M': '60min'
  };
  const functionName = timeframe === '1M' || timeframe === '1W' ? 'TIME_SERIES_DAILY' : 'TIME_SERIES_INTRADAY';
  const params = {
    function: functionName,
    symbol,
    apikey: API_KEY || 'demo'
  };
  if (functionName === 'TIME_SERIES_INTRADAY') {
    params.interval = intervalMap[timeframe] || '60min';
    params.outputsize = 'compact';
  } else {
    params.outputsize = 'compact';
  }
  try {
    const data = await safeFetch(baseAlpha, params);
    const timeSeries = data['Time Series (1min)'] || data['Time Series (5min)'] || data['Time Series (15min)'] || data['Time Series (60min)'] || data['Time Series (Daily)'];
    if (!timeSeries) {
      throw new Error('No chart data available');
    }
    const normalizeTime = (timestamp) => {
      if (timestamp.includes(' ')) {
        return timestamp;
      }
      return timestamp;
    };
    const points = Object.keys(timeSeries)
      .slice(0, 80)
      .reverse()
      .map((timestamp) => {
        const point = timeSeries[timestamp];
        return {
          time: normalizeTime(timestamp),
          open: Number(point['1. open']),
          high: Number(point['2. high']),
          low: Number(point['3. low']),
          close: Number(point['4. close']),
          volume: Number(point['5. volume'] || 0)
        };
      });
    cache.set(cacheKey, points);
    return points;
  } catch (error) {
    const formatDate = (date) => {
      const year = date.getUTCFullYear();
      const month = String(date.getUTCMonth() + 1).padStart(2, '0');
      const day = String(date.getUTCDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };
    const fallback = Array.from({ length: 50 }, (_, idx) => {
      const date = new Date();
      date.setUTCDate(date.getUTCDate() - (49 - idx));
      const price = 100 + idx * 0.3 + Math.sin(idx / 3) * 1.4;
      return {
        time: formatDate(date),
        open: Number((price - 1).toFixed(2)),
        high: Number((price + 1.5).toFixed(2)),
        low: Number((price - 1.2).toFixed(2)),
        close: Number(price.toFixed(2)),
        volume: 1000 + idx * 10
      };
    });
    cache.set(cacheKey, fallback);
    return fallback;
  }
};

const getNewsFeed = async () => {
  const cached = cache.get('news');
  if (cached) return cached;
  const sampleNews = [
    {
      title: 'NIFTY holds 23,300 after global tech rally as FII flows surge',
      source: 'Market Pulse',
      sentiment: 'Bullish',
      timestamp: '2m ago',
      category: 'Stocks',
      image: 'https://images.unsplash.com/photo-1513149739851-50f01dfcbd39?auto=format&fit=crop&w=900&q=80',
      impact: 'High',
      tags: ['Rally', 'FII', 'Index']
    },
    {
      title: 'RBI rate expectations shift as inflation cools in April CPI print',
      source: 'Economic Times',
      sentiment: 'Neutral',
      timestamp: '10m ago',
      category: 'Economy',
      image: 'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?auto=format&fit=crop&w=900&q=80',
      impact: 'Medium',
      tags: ['Inflation', 'Policy', 'Macro']
    },
    {
      title: 'Infosys and TCS earnings outlook turns positive ahead of results',
      source: 'TradingWire',
      sentiment: 'Bullish',
      timestamp: '30m ago',
      category: 'Tech',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80',
      impact: 'High',
      tags: ['Earnings', 'IT', 'Results']
    },
    {
      title: 'Oil swing pushes crude lower while gold finds safe-haven demand',
      source: 'Bloomberg',
      sentiment: 'Bearish',
      timestamp: '45m ago',
      category: 'Commodity',
      image: 'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=900&q=80',
      impact: 'Medium',
      tags: ['Oil', 'Gold', 'Commodities']
    }
  ];
  cache.set('news', sampleNews, 60);
  return sampleNews;
};

const getLastUpdate = () => lastUpdate;

const initializeRefresh = () => {
  refreshTicker();
  setInterval(refreshTicker, 20000);
};

module.exports = {
  getTickerData,
  getChartData,
  getNewsFeed,
  getLastUpdate,
  initializeRefresh
};
