import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { LeftBanner, RightBanner } from '../components/SideBanners';
import '../App.css';

const Layout = () => {
  const [showCookies, setShowCookies] = useState(true);

  return (
    <div className="app flex-col">
      <Navbar />

      <div className="app-body-layout flex">
        <LeftBanner />
        <main className="main-content main-content--wide">
          <Outlet />
          <Footer />
        </main>
        <RightBanner />
      </div>

      {showCookies && (
        <div className="cookie-consent-bar flex items-center justify-between">
          <div className="cookie-text">
            We use cookies to ensure that we give you the best experience on our website. If you continue to use this site we will assume that you are happy with it.{' '}
            <a href="#" className="cookie-link">Read our privacy policy</a>
          </div>
          <div className="cookie-actions flex gap-2">
            <button className="cookie-btn cookie-ok" onClick={() => setShowCookies(false)}>Ok</button>
            <button className="cookie-btn cookie-no" onClick={() => setShowCookies(false)}>No</button>
          </div>
        </div>
      )}

      <button className="help-widget-btn flex items-center gap-2">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" className="help-icon">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
          <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
        <span>Help</span>
      </button>
    </div>
  );
};

export default Layout;
