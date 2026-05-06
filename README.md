# TradeSphere - MERN Trading Dashboard

Professional-grade trading dashboard built with the MERN stack and a premium trading UI. The app includes live ticker market data, charting, watchlist and portfolio management, a heatmap, news feed, and trading simulator screens.

## Structure

- `backend/` - Express API server, MongoDB models, market cache and endpoints.
- `frontend/` - React SPA with premium dashboard UI, charts, router and context.

## Features

- Live market ticker bar with infinite scroll
- Intelligent polling and cached market updates
- Candlestick chart dashboard using Lightweight Charts
- Watchlist persistence in MongoDB
- Portfolio tracking system
- Market heatmap and news feed panels
- Responsive, dark neon trading terminal design

## Setup

1. Install dependencies:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. Configure backend environment:
   - Copy `backend/.env.example` to `backend/.env`
   - Set `MONGO_URI` and `ALPHA_VANTAGE_KEY`

3. Start the app:
   ```bash
   cd backend && npm run dev
   cd ../frontend && npm start
   ```

4. Open the frontend at `http://localhost:3000`

## Notes

- The backend polls live market data every 20 seconds and caches responses for fast UI updates.
- The frontend uses context and optimized state management for minimal re-renders.
- This scaffold is built to support further growth like JWT auth, Google OAuth, alerts, and paper trading.
