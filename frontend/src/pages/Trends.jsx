import HeatmapWidget from '../components/HeatmapWidget';


const Trends = () => (
  <section className="page-panel panel">
    <div className="panel-heading">
      <div>
        <h2>Market Trends</h2>
        <p>Institutional-grade market sentiment and technical heat.</p>
      </div>
    </div>
    <HeatmapWidget />
  </section>
);

export default Trends;
