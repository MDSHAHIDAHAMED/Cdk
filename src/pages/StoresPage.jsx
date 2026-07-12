import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { storeReviews } from '../data/viewPagesData';
import './ViewPages.css';

const StoresPage = () => {
  const [query, setQuery] = useState('');
  const [officialOnly, setOfficialOnly] = useState(false);

  const filtered = useMemo(() => {
    return storeReviews.filter((store) => {
      const matchQuery = store.name.toLowerCase().includes(query.toLowerCase());
      const matchOfficial = !officialOnly || store.official;
      return matchQuery && matchOfficial;
    });
  }, [query, officialOnly]);

  return (
    <div className="view-page stores-view">
      <header className="stores-intro">
        <h1>Stores reviews</h1>
        <p className="updated-tag">(Updated 2025)</p>
        <p>
          Looking for <strong>trusted CD Key websites</strong> and the best <strong>game key stores</strong>?
          We’ve collected genuine reviews from Trustpilot, Reviews.io, and Sitejabber to help you find the most reliable key shops.
        </p>
        <p>
          Want to save even more? Check out our <Link to="/vouchers">Vouchers & Discount Codes</Link> page for the latest coupons.
        </p>
        <ul className="stores-checklist">
          <li>Compare the best CD key stores</li>
          <li>Read reviews from real players</li>
          <li>Find safe and cheap game keys</li>
        </ul>
      </header>

      <div className="stores-toolbar">
        <input
          type="search"
          placeholder="Search for a merchant..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <label className="official-check">
          <input
            type="checkbox"
            checked={officialOnly}
            onChange={(e) => setOfficialOnly(e.target.checked)}
          />
          Official stores only
        </label>
      </div>

      <div className="stores-tiles">
        {filtered.map((store) => (
          <article key={store.id} className="store-tile">
            <h3>{store.name}</h3>
            <div className="store-tile-logo" style={{ background: store.color }}>
              {store.name.slice(0, 2).toUpperCase()}
            </div>
            {store.votes > 0 ? (
              <>
                <span className="store-votes">{store.votes} votes</span>
                <div className="store-stars">
                  {'★'.repeat(store.stars)}{'☆'.repeat(5 - store.stars)}
                </div>
              </>
            ) : (
              <button type="button" className="rate-it-btn">Rate it!</button>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export default StoresPage;
