import NewsFeed from '../components/NewsFeed';

const News = () => (
  <section className="page-panel panel">
    <div className="panel-heading">
      <div>
        <h2>Financial News</h2>
        <p>Filtered market coverage and sentiment on the fly.</p>
      </div>
    </div>
    <NewsFeed />
  </section>
);

export default News;
