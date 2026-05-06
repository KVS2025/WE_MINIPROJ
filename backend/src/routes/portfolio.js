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
  res.json({ portfolio: user.portfolio });
});

router.post('/', async (req, res) => {
  const { symbol, name, quantity, buyPrice, sector } = req.body;
  const user = await getUser();
  const existing = user.portfolio.find(item => item.symbol === symbol.toUpperCase());
  if (existing) {
    existing.quantity = quantity;
    existing.buyPrice = buyPrice;
    existing.sector = sector;
    existing.updatedAt = new Date();
  } else {
    user.portfolio.push({ symbol: symbol.toUpperCase(), name, quantity, buyPrice, sector, updatedAt: new Date() });
  }
  await user.save();
  res.json({ portfolio: user.portfolio });
});

router.delete('/:symbol', async (req, res) => {
  const { symbol } = req.params;
  const user = await getUser();
  user.portfolio = user.portfolio.filter(item => item.symbol !== symbol.toUpperCase());
  await user.save();
  res.json({ portfolio: user.portfolio });
});

module.exports = router;
