import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './ViewPages.css';

const PROVIDERS = [
  { id: 'facebook', label: 'Continue with Facebook', color: '#1877f2', desc: 'Connect your Facebook account' },
  { id: 'google', label: 'Continue with Google', color: '#ea4335', desc: 'Sign in using Google' },
  { id: 'steam', label: 'Continue with Steam', color: '#1b2838', desc: 'Link Steam for rewards & wishlist' },
  { id: 'discord', label: 'Continue with Discord', color: '#5865f2', desc: 'Join community events faster' },
  { id: 'twitch', label: 'Continue with Twitch', color: '#9146ff', desc: 'Unlock streamer rewards' },
];

const LoginPage = () => {
  const location = useLocation();
  const [selected, setSelected] = useState(location.state?.provider || null);
  const [message, setMessage] = useState('');

  const handleLogin = (providerId) => {
    setSelected(providerId);
    const provider = PROVIDERS.find((p) => p.id === providerId);
    setMessage(`Demo: ${provider?.label} flow opened. Connect a real OAuth provider to finish auth.`);
  };

  return (
    <div className="view-page login-view">
      <div className="login-card">
        <div className="login-card-brand">
          <strong>ALLKEYSHOP</strong>
          <span>Sign in to save lists, alerts and reward points</span>
        </div>

        <h1>Login</h1>
        <p className="login-lead">
          Choose a social account to continue. AllKeyShop uses trusted providers — no password form needed.
        </p>

        <div className="login-provider-list">
          {PROVIDERS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`login-provider-row${selected === p.id ? ' is-active' : ''}`}
              onClick={() => handleLogin(p.id)}
            >
              <span className="login-provider-badge" style={{ background: p.color }}>
                {p.label.split(' ').pop().slice(0, 1)}
              </span>
              <span className="login-provider-copy">
                <strong>{p.label}</strong>
                <em>{p.desc}</em>
              </span>
            </button>
          ))}
        </div>

        {message && <div className="login-message">{message}</div>}

        <p className="login-footnote">
          By signing in you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
        </p>

        <Link to="/" className="login-back">← Back to Allkeyshop</Link>
      </div>
    </div>
  );
};

export default LoginPage;
