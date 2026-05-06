const express = require('express');
const router = express.Router();
const marketService = require('../utils/marketService');

router.get('/ticker', async (req, res) => {
  try {
    const ticker = await marketService.getTickerData();
    res.json({ ticker, updatedAt: marketService.getLastUpdate() });
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch ticker', error: error.message });
  }
});

router.get('/chart/:symbol', async (req, res) => {
  const { symbol } = req.params;
  const { timeframe = '1D' } = req.query;
  try {
    const chart = await marketService.getChartData(symbol.toUpperCase(), timeframe);
    res.json({ symbol: symbol.toUpperCase(), timeframe, chart });
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch chart data', error: error.message });
  }
});

router.get('/news', async (req, res) => {
  try {
    const news = await marketService.getNewsFeed();
    res.json({ news });
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch news', error: error.message });
  }
});

module.exports = router;
