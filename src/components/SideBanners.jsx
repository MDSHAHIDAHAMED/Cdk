import React from 'react';
import './SideBanners.css';

export const LeftBanner = () => {
  return (
    <div className="side-banner side-banner-left">
      <div className="banner-sticky-content">
        <div className="game-boost flex items-center justify-center gap-1">
          <span className="crown-icon">👑</span>
          <span className="boost-text">GAME BOOST</span>
        </div>
        
        <div className="summer-sale">
          <div className="summer-title animate-pulse">SUMMER</div>
          <div className="sale-title">SALE</div>
          <div className="sale-illustration">
            <div className="ice-block">
              <span className="ice-emoji">🧊</span>
              <span className="sweat-emoji">🔥</span>
            </div>
          </div>
        </div>

        <div className="cards-container">
          <div className="gift-card-wrapper steam-card-wrapper-1">
            <div className="gift-card steam-card">
              <div className="card-brand">STEAM</div>
              <div className="card-sub">GIFT CARDS</div>
              <div className="card-logo">🎮</div>
            </div>
          </div>
          
          <div className="gift-card-wrapper steam-card-wrapper-2">
            <div className="gift-card steam-card">
              <div className="card-brand">STEAM</div>
              <div className="card-sub">GIFT CARDS</div>
              <div className="card-logo">🎮</div>
            </div>
          </div>
        </div>

        <div className="promo-text-section">
          <div className="promo-extra">EXTRA</div>
          <div className="promo-percent">7% OFF</div>
          <div className="promo-category">GIFT CARDS</div>
        </div>

        <button className="coupon-code-btn" onClick={() => navigator.clipboard.writeText('AKS7')}>
          AKS7
        </button>
      </div>
    </div>
  );
};

export const RightBanner = () => {
  return (
    <div className="side-banner side-banner-right">
      <div className="banner-sticky-content">
        <div className="game-boost flex items-center justify-center gap-1">
          <span className="crown-icon">👑</span>
          <span className="boost-text">GAME BOOST</span>
        </div>
        
        <div className="summer-sale">
          <div className="summer-title animate-pulse">SUMMER</div>
          <div className="sale-title">SALE</div>
          <div className="sale-illustration">
            <div className="ice-block">
              <span className="ice-emoji">🧊</span>
              <span className="sweat-emoji">🔥</span>
            </div>
          </div>
        </div>

        <div className="cards-container">
          <div className="gift-card-wrapper steam-card-wrapper-1">
            <div className="gift-card steam-card">
              <div className="card-brand">STEAM</div>
              <div className="card-sub">GIFT CARDS</div>
              <div className="card-logo">🎮</div>
            </div>
          </div>
          
          <div className="gift-card-wrapper roblox-card-wrapper">
            <div className="gift-card roblox-card">
              <div className="card-brand">ROBLOX</div>
              <div className="card-sub">GIFT CARDS</div>
              <div className="card-logo">🧱</div>
            </div>
          </div>
          
          <div className="gift-card-wrapper xbox-card-wrapper">
            <div className="gift-card xbox-card">
              <div className="card-brand">XBOX</div>
              <div className="card-sub">GIFT CARDS</div>
              <div className="card-logo">✖️</div>
            </div>
          </div>
        </div>

        <div className="promo-text-section">
          <div className="promo-extra">EXTRA</div>
          <div className="promo-percent">7% OFF</div>
          <div className="promo-category">GIFT CARDS</div>
        </div>

        <div className="promo-usecode">USE CODE</div>
        <button className="coupon-code-btn" onClick={() => navigator.clipboard.writeText('AKS7')}>
          AKS7
        </button>
      </div>
    </div>
  );
};
