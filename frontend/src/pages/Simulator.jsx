import { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const Simulator = () => {
  const { portfolio } = useAppContext();
  const [cash] = useState(500000);

  return (
    <section className="panel page-panel simulator-page">
      <div className="panel-heading">
        <div>
          <h2>Trading Simulator</h2>
          <p>Paper trading mode with virtual capital and performance tracking.</p>
        </div>
      </div>
      <div className="simulator-grid">
        <div className="simulator-card">
          <p>Virtual balance</p>
          <h3>₹{cash.toLocaleString()}</h3>
        </div>
        <div className="simulator-card">
          <p>Active positions</p>
          <h3>{portfolio.length}</h3>
        </div>
        <div className="simulator-card">
          <p>Paper trade ranking</p>
          <h3>#12</h3>
        </div>
      </div>
      <div className="simulator-notes">
        <p>Use the watchlist and portfolio modules to position simulated trades. This environment is built to mirror a premium paper trading workflow.</p>
      </div>
    </section>
  );
};

export default Simulator;
