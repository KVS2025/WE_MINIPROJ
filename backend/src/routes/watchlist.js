const express = require('express');
const router = express.Router();
const User = require('../models/User');

const getUser = async () => {
  let user = await User.findOne({ email: 'demo@tradingterminal.app' });
  if (!user) {
    user = await User.create({ email: 'demo@tradingterminal.app', name: 'Trader', watchlist: [], portfolio: [], alerts: [] });
  }
  return user;
};

router.get('/', async (req, res) => {
  const user = await getUser();
  res.json({ watchlist: user.watchlist });
});

router.post('/', async (req, res) => {
  const { symbol, name, tags = [] } = req.body;
  const user = await getUser();
  const existing = user.watchlist.find(item => item.symbol === symbol.toUpperCase());
  if (!existing) {
    user.watchlist.unshift({ symbol: symbol.toUpperCase(), name, tags, createdAt: new Date() });
    await user.save();
  }
  res.json({ watchlist: user.watchlist });
});

router.delete('/:symbol', async (req, res) => {
  const { symbol } = req.params;
  const user = await getUser();
  user.watchlist = user.watchlist.filter(item => item.symbol !== symbol.toUpperCase());
  await user.save();
  res.json({ watchlist: user.watchlist });
});

module.exports = router;
