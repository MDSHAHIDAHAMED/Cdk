import { Link } from 'react-router-dom';
import { rewardSteps } from '../data/mockData';
import './HomeExtras.css';

export const SeoSection = () => (
  <section className="seo-section">
    <h2>CD Keys, Cheap Steam Keys, and Game Codes at the Best Prices</h2>
    <p>
      At Allkeyshop.com, we lead the market in price comparison for CD keys, cheap Steam keys, and game codes,
      offering deals across a vast selection of games. Compare affordable prices for PS5, Xbox, Steam and Nintendo Switch keys from trusted sellers.
    </p>
    <h3>More Than Just a Price Comparison: Your Ultimate Video Game Price Tracker</h3>
    <p>
      Allkeyshop also offers editorial content, buying guides and expert tips. Track Steam, Xbox Game Pass and PS Plus prices
      in EUR, USD and GBP — and never miss a sale on new releases across PC, PlayStation, Xbox and Nintendo Switch.
    </p>
  </section>
);

export const RewardBanner = () => (
  <section className="reward-banner">
    <div className="reward-banner-inner">
      <div className="reward-brand">
        <strong>ALLKEYSHOP</strong>
        <span>COMPARE GAME PRICE</span>
      </div>
      <div className="reward-steps-row">
        {rewardSteps.map((step) => (
          <div key={step.step} className="reward-banner-step">
            <div className="reward-icon">{step.step}</div>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
      <Link to="/rewards" className="reward-join-btn">Join our reward program</Link>
    </div>
  </section>
);

export const TrustSection = () => (
  <section className="trust-section">
    <div className="trust-card trust-rating">
      <div className="trustpilot-stars">★★★★★</div>
      <strong>1,448 Reviews</strong>
      <p>CHOOSE YOUR SHOPS SAFELY WITH ALLKEYSHOP</p>
    </div>
    <div className="trust-card">
      <h4>Official and key sellers</h4>
      <p>We have selected more than 61 official dealers and keysellers to create the largest price comparison database specialised in video games.</p>
    </div>
    <div className="trust-card">
      <h4>Market best prices</h4>
      <p>With 209,181 games, we strive to find and maintain the best prices. Explore accurate listings and use coupons to maximise savings.</p>
    </div>
    <div className="trust-card">
      <h4>Buyer Protection</h4>
      <p>At Allkeyshop you are our priority. Therefore it is important that you always get the product you bought in the proper timeframe.</p>
    </div>
  </section>
);
