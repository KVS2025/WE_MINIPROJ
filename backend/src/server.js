const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const marketRoutes = require('./routes/market');
const watchlistRoutes = require('./routes/watchlist');
const portfolioRoutes = require('./routes/portfolio');
const marketService = require('./utils/marketService');

dotenv.config();
const app = express();
app.use(cors({ origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002', 'http://localhost:3003'] }));
app.use(express.json());

app.use('/api/market', marketRoutes);
app.use('/api/watchlist', watchlistRoutes);
app.use('/api/portfolio', portfolioRoutes);

app.get('/api/status', (req, res) => res.json({ status: 'online', updatedAt: marketService.getLastUpdate() }));

const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => {
    marketService.initializeRefresh();
    app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error('Failed to start backend', error);
    process.exit(1);
  });
