import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { topNavLinks } from '../data/mockData';
import './Navbar.css';

const menuSections = [
  {
    title: 'Products',
    links: [
      { label: 'Games', path: '/games' },
      { label: 'Prepaids', path: '/prepaids' },
      { label: 'Gift Cards', path: '/gift-cards' },
      { label: 'Subs', path: '/subscriptions' },
      { label: 'In-game currencies', path: '/in-game-currencies' },
      { label: 'Calendar', path: '/calendar' },
      { label: 'Free', path: '/free' },
    ],
  },
  {
    title: 'Stores',
    links: [
      { label: 'Reviews', path: '/stores' },
      { label: 'Vouchers', path: '/vouchers' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Reward Program', path: '/rewards' },
      { label: 'News', path: '/news' },
    ],
  },
];

const LANGUAGES = [
  { code: 'EN', label: 'EN', flag: '🇪🇺', name: 'English' },
  { code: 'FR', label: 'FR', flag: '🇫🇷', name: 'Français' },
  { code: 'DE', label: 'DE', flag: '🇩🇪', name: 'Deutsch' },
  { code: 'ES', label: 'ES', flag: '🇪🇸', name: 'Español' },
  { code: 'IT', label: 'IT', flag: '🇮🇹', name: 'Italiano' },
  { code: 'PT', label: 'PT', flag: '🇵🇹', name: 'Português' },
  { code: 'NL', label: 'NL', flag: '🇳🇱', name: 'Nederlands' },
];

const CURRENCIES = [
  { code: 'EUR', symbol: '€', label: 'EUR €' },
  { code: 'USD', symbol: '$', label: 'USD $' },
  { code: 'GBP', symbol: '£', label: 'GBP £' },
];

const LOGIN_PROVIDERS = [
  { id: 'facebook', label: 'Facebook', color: '#1877f2', icon: 'f' },
  { id: 'google', label: 'Google', color: '#ea4335', icon: 'G' },
  { id: 'steam', label: 'Steam', color: '#1b2838', icon: 'S' },
  { id: 'discord', label: 'Discord', color: '#5865f2', icon: 'D' },
  { id: 'twitch', label: 'Twitch', color: '#9146ff', icon: 'T' },
];

const EuFlag = () => (
  <svg viewBox="0 0 120 120" width="18" height="18">
    <circle cx="60" cy="60" r="50" fill="#003399" />
    <g fill="#ffcc00">
      <polygon points="60,20 62,26 69,26 64,30 66,37 60,33 54,37 56,30 51,26 58,26" />
      <polygon points="60,100 62,94 69,94 64,90 66,83 60,87 54,83 56,90 51,94 58,94" />
      <polygon points="20,60 26,62 26,69 30,64 37,66 33,60 37,54 30,56 26,51 26,58" />
      <polygon points="100,60 94,62 94,69 90,64 83,66 87,60 83,54 90,56 94,51 94,58" />
      <polygon points="32,32 37,36 34,42 39,38 45,41 41,35 45,30 39,31 37,25 35,31" />
      <polygon points="88,88 83,84 86,78 81,82 75,79 79,85 75,90 81,89 83,95 85,89" />
      <polygon points="32,88 37,84 34,78 39,82 45,79 41,85 45,90 39,89 37,95 35,89" />
      <polygon points="88,32 83,36 86,42 81,38 75,41 79,35 75,30 81,31 83,25 85,31" />
    </g>
  </svg>
);

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [language, setLanguage] = useState('EN');
  const [currency, setCurrency] = useState('EUR');
  const actionsRef = useRef(null);

  const currentCurrency = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];

  useEffect(() => {
    const onDocClick = (e) => {
      if (!actionsRef.current?.contains(e.target)) {
        setLangOpen(false);
        setLoginOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const toggleLang = () => {
    setLangOpen((v) => !v);
    setLoginOpen(false);
    setMenuOpen(false);
  };

  const toggleLogin = () => {
    setLoginOpen((v) => !v);
    setLangOpen(false);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-top container">
        <div className="navbar-left flex items-center gap-6">
          <Link to="/" className="logo flex items-center gap-2">
            <svg viewBox="0 0 24 24" width="24" height="24" className="logo-key-icon" fill="currentColor">
              <path d="M12.63 2a7.14 7.14 0 0 0-6.9 5.39 6.87 6.87 0 0 0 .47 4.9L2 16.5v4.5a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-2h2a1 1 0 0 0 1-1v-2h2c.07 0 .15 0 .22-.03L14.7 15a7.14 7.14 0 1 0-2.07-13zm3.87 9a2.5 2.5 0 1 1 2.5-2.5 2.5 2.5 0 0 1-2.5 2.5z" />
            </svg>
            <span className="logo-text">ALLKEYSHOP</span>
          </Link>
          <button
            className={`menu-btn flex items-center gap-2 ${menuOpen ? 'is-open' : ''}`}
            onClick={() => {
              setMenuOpen((v) => !v);
              setLangOpen(false);
              setLoginOpen(false);
            }}
            aria-expanded={menuOpen}
          >
            <div className="hamburger-icon">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span className="menu-btn-label">MENU</span>
          </button>
        </div>

        <div className="search-bar-wrapper">
          <div className="search-bar">
            <input type="text" placeholder="Search for a game..." />
            <div className="search-shortcut flex items-center gap-1">
              <span className="key">Ctrl</span>
              <span className="key">K</span>
            </div>
            <button className="search-btn" type="button">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
          </div>
        </div>

        <div className="navbar-actions flex items-center gap-4" ref={actionsRef}>
          <div className="lang-wrap">
            <button
              type="button"
              className={`region-selector flex items-center gap-2${langOpen ? ' is-open' : ''}`}
              onClick={toggleLang}
              aria-expanded={langOpen}
              aria-label="Open language and currency menu"
            >
              <div className="circular-flag-container">
                <EuFlag />
              </div>
              <span className="lang-text">{language}</span>
              <span className="currency-text">{currentCurrency.symbol}</span>
              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" className="dropdown-chevron">
                <path d="M6 9l6 6 6-6"></path>
              </svg>
            </button>

            {langOpen && (
              <div className="lang-dropdown">
                <div className="lang-col">
                  <div className="lang-col-title">Language</div>
                  <ul>
                    {LANGUAGES.map((lang) => (
                      <li key={lang.code}>
                        <button
                          type="button"
                          className={language === lang.code ? 'is-active' : ''}
                          onClick={() => {
                            setLanguage(lang.code);
                            setLangOpen(false);
                          }}
                        >
                          <span className="lang-flag">{lang.flag}</span>
                          {lang.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lang-separator" />
                <div className="lang-col">
                  <div className="lang-col-title">Currency</div>
                  <ul>
                    {CURRENCIES.map((cur) => (
                      <li key={cur.code}>
                        <button
                          type="button"
                          className={currency === cur.code ? 'is-active' : ''}
                          onClick={() => {
                            setCurrency(cur.code);
                            setLangOpen(false);
                          }}
                        >
                          {cur.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="login-wrap">
            <button
              className={`user-btn${loginOpen ? ' is-open' : ''}`}
              type="button"
              onClick={toggleLogin}
              aria-expanded={loginOpen}
              aria-label="Open login menu"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </button>

            {loginOpen && (
              <div className="login-dropdown">
                <div className="login-dropdown-title">Login with</div>
                <div className="login-providers">
                  {LOGIN_PROVIDERS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className="login-provider-btn"
                      style={{ background: p.color }}
                      title={`Login with ${p.label}`}
                      onClick={() => {
                        setLoginOpen(false);
                        navigate('/login', { state: { provider: p.id } });
                      }}
                    >
                      <span>{p.icon}</span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="login-full-link"
                  onClick={() => {
                    setLoginOpen(false);
                    navigate('/login');
                  }}
                >
                  Open login page →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="menu-drawer">
          <div className="container menu-drawer-grid">
            {menuSections.map((section) => (
              <div key={section.title} className="menu-drawer-section">
                <h4>{section.title}</h4>
                <ul>
                  {section.links.map((link) => (
                    <li key={link.path + link.label}>
                      <NavLink to={link.path} onClick={() => setMenuOpen(false)}>
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="navbar-bottom">
        <div className="container flex items-center justify-center gap-6 nav-links">
          {topNavLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
