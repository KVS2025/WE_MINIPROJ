import { useMemo, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useAppContext } from '../context/AppContext';

const COLORS = ['#22d07f', '#4f7dff', '#a86dff', '#ffb74d', '#ff5c8d'];

const PortfolioPanel = () => {
  const { portfolio, removePortfolioItem } = useAppContext();
  const totalValue = useMemo(() => portfolio.reduce((sum, item) => sum + item.quantity * item.buyPrice, 0), [portfolio]);
  const chartData = useMemo(() => portfolio.map((item, index) => ({ name: item.symbol, value: item.quantity * item.buyPrice, color: COLORS[index % COLORS.length] })), [portfolio]);

  return (
    <section className="panel portfolio-card">
      <div className="panel-heading">
        <div>
          <h2>Portfolio Snapshot</h2>
          <p>Holdings, unrealized P/L and sector exposures.</p>
        </div>
        <span className="badge">Total value ₹{totalValue.toFixed(0)}</span>
      </div>
      <div className="portfolio-content">
        <div className="portfolio-chart">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={4}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="portfolio-table">
          {portfolio.length ? portfolio.map((holding) => (
            <div key={holding.symbol} className="holding-row">
              <div>
                <strong>{holding.symbol}</strong>
                <p>{holding.name || 'Equity position'}</p>
              </div>
              <div>
                <span>Qty {holding.quantity}</span>
                <span>₹{(holding.quantity * holding.buyPrice).toFixed(2)}</span>
                <button onClick={() => removePortfolioItem(holding.symbol)}>Sell</button>
              </div>
            </div>
          )) : <p className="muted">No active holdings yet. Add positions to build your book.</p>}
        </div>
      </div>
    </section>
  );
};

export default PortfolioPanel;
