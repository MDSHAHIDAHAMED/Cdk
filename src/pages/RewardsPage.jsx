import { Link } from 'react-router-dom';
import { rewardSteps } from '../data/mockData';
import './SimplePages.css';

const RewardsPage = () => (
  <div className="simple-page">
    <nav className="catalog-breadcrumb">
      <Link to="/">Allkeyshop</Link>
      <span>›</span>
      <span>Rewards</span>
    </nav>
    <header className="catalog-header">
      <h1>Reward Program</h1>
      <p>Link Steam, spin the wheel, join Discord and win gift cards or hardware prizes.</p>
    </header>
    <div className="reward-steps">
      {rewardSteps.map((step) => (
        <article key={step.step} className="reward-step">
          <div className="reward-step-num">{step.step}</div>
          <h3>{step.title}</h3>
          <p>{step.desc}</p>
        </article>
      ))}
    </div>
    <div className="reward-cta">
      <button type="button">Join our reward program</button>
      <p>1,448 Trustpilot reviews · Buyer protection on every purchase</p>
    </div>
  </div>
);

export default RewardsPage;
