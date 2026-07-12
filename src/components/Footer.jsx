import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-grid">
      <div>
        <h4>Need Help?</h4>
        <ul>
          <li><a href="#">About Us ?</a></li>
          <li><a href="#">How Allkeyshop works ?</a></li>
          <li><a href="#">Why are prices so low?</a></li>
          <li><a href="#">The key I bought doesn’t work ?</a></li>
          <li><a href="#">How to activate your CDKey ?</a></li>
          <li><a href="#">FAQs ?</a></li>
          <li><a href="#">Allkeyshop Extension ?</a></li>
        </ul>
      </div>
      <div>
        <h4>Partnership</h4>
        <ul>
          <li><a href="#">Twitch/Kick</a></li>
          <li><a href="#">Merchants</a></li>
          <li><a href="#">Youtube</a></li>
        </ul>
      </div>
      <div>
        <h4>Categories</h4>
        <div className="footer-cats">
          <ul>
            <li><Link to="/games">PC</Link></li>
            <li><Link to="/games">Xbox</Link></li>
            <li><Link to="/games">Playstation</Link></li>
            <li><Link to="/games">Nintendo</Link></li>
          </ul>
          <ul>
            <li><Link to="/vouchers">Store Vouchers</Link></li>
            <li><Link to="/games">Game Price Tracker</Link></li>
            <li><Link to="/rewards">Reward Program</Link></li>
            <li><Link to="/gift-cards">Gift Cards</Link></li>
            <li><Link to="/free">Deals / Free</Link></li>
            <li><Link to="/stores">Store Reviews</Link></li>
            <li><a href="#">Top Games 2025</a></li>
            <li><a href="#">AKS Merch USA</a></li>
            <li><a href="#">AKS Merch EUROPE</a></li>
          </ul>
        </div>
      </div>
      <div>
        <h4>Newsletter</h4>
        <p>Subscribe to get the Best Deals, Free Games and Coupons.</p>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Enter your email" required />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </div>
    <div className="footer-bottom">
      <span>
        <a href="#">Terms of Service</a> · <a href="#">Privacy Policy</a> · <a href="#">Contact Us</a> · <a href="#">Career</a> · <a href="#">Allkeyshop Foundation</a>
      </span>
      <span>Copyright © 2026 Allkeyshop</span>
    </div>
  </footer>
);

export default Footer;
