import { Link } from 'react-router-dom';
import { freeDeals } from '../data/mockData';
import './SimplePages.css';

const FreePage = () => (
  <div className="simple-page">
    <nav className="catalog-breadcrumb">
      <Link to="/">Allkeyshop</Link>
      <span>›</span>
      <span>Free / Daily Deals</span>
    </nav>
    <header className="catalog-header">
      <h1>Free & Daily Deals</h1>
      <p>Claim free games, weekends, trials and limited giveaways before they expire.</p>
    </header>
    <div className="deal-grid">
      {freeDeals.map((deal) => (
        <article key={deal.id} className="deal-card">
          <img src={deal.image} alt={deal.title} />
          <div className="deal-card-body">
            <span className="deal-tag">{deal.type}</span>
            <h3>{deal.title}</h3>
            <p>Ends {deal.ends}</p>
            <button type="button">View deal</button>
          </div>
        </article>
      ))}
    </div>
  </div>
);

export default FreePage;
