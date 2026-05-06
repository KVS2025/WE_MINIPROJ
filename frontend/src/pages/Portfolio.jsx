import { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const Portfolio = () => {
  const { portfolio, createPortfolioItem, removePortfolioItem } = useAppContext();
  const [symbol, setSymbol] = useState('HDFCBANK.BSE');
  const [name, setName] = useState('HDFC Bank');
  const [quantity, setQuantity] = useState(20);
  const [buyPrice, setBuyPrice] = useState(1162.5);
  const [sector, setSector] = useState('Financials');

  return (
    <section className="panel page-panel">
      <div className="panel-heading">
        <div>
          <h2>Portfolio</h2>
          <p>Track holdings, position size and unrealized performance.</p>
        </div>
      </div>
      <div className="page-actions">
        <div className="form-inline">
          <input value={symbol} onChange={(e) => setSymbol(e.target.value)} placeholder="Symbol" />
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
          <input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} placeholder="Qty" />
          <input type="number" value={buyPrice} onChange={(e) => setBuyPrice(Number(e.target.value))} placeholder="Buy price" />
          <input value={sector} onChange={(e) => setSector(e.target.value)} placeholder="Sector" />
          <button type="button" onClick={() => createPortfolioItem({ symbol, name, quantity, buyPrice, sector })}>Add position</button>
        </div>
      </div>
      <div className="portfolio-list page-list">
        {portfolio.map((holding) => (
          <article key={holding.symbol} className="holding-entry">
            <div>
              <strong>{holding.symbol}</strong>
              <p>{holding.name}</p>
            </div>
            <div>
              <span>{holding.quantity} shares</span>
              <span>Buy ₹{holding.buyPrice}</span>
              <button onClick={() => removePortfolioItem(holding.symbol)}>Remove</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
