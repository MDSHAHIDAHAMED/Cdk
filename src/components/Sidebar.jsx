import React, { useState } from 'react';
import { topGames } from '../data/mockData';
import './Sidebar.css';

const Sidebar = () => {
  const [activeConsole, setActiveConsole] = useState('ALL');
  const [activeTab, setActiveTab] = useState('POPULAR');

  // Filter games based on console tab selection
  const getFilteredGames = () => {
    let filtered = [...topGames];
    
    // Simple filter simulation
    if (activeConsole === 'PC') {
      filtered = filtered.filter(g => !g.title.includes('Xbox') && !g.title.includes('PS5'));
    } else if (activeConsole === 'XBOX') {
      filtered = filtered.filter(g => g.title.includes('Xbox') || g.title.includes('GTA 6'));
    } else if (activeConsole === 'PS') {
      filtered = filtered.filter(g => g.title.includes('PS5') || g.title.includes('GTA 6') || g.title.includes('Assassin'));
    } else if (activeConsole === 'SWITCH') {
      filtered = filtered.filter(g => g.price.replace('€', '') < 20); // Simulating cheap/Switch games
    }

    if (activeTab === 'COMING') {
      // Simulate coming soon by reversing or sorting
      return filtered.slice().reverse().slice(0, 5);
    }
    
    return filtered.slice(0, 15);
  };

  return (
    <aside className="sidebar flex-col gap-4">
      {/* 1. Free Games Banner */}
      <div className="sidebar-banner-card free-games-banner">
        <div className="banner-bg-graphics">
          <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=180&fit=crop" alt="Free Games" className="free-games-img" />
          <div className="play-button-overlay">
            <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <div className="free-games-content flex-col justify-between">
            <span className="free-tag">THESE FREE GAMES</span>
            <span className="free-sub">ARE TOO GOOD TO IGNORE!</span>
          </div>
        </div>
      </div>

      {/* 2. Giveaway Banner */}
      <div className="sidebar-banner-card giveaway-banner flex items-center justify-between">
        <div className="giveaway-left flex items-center gap-3">
          <div className="trophy-container">
            <span className="trophy-emoji">🏆</span>
          </div>
          <div className="giveaway-info flex-col">
            <span className="giveaway-label">GIVEAWAY</span>
            <span className="giveaway-title">WORLD CUP 2026</span>
            <span className="giveaway-sub">FANTASY GAME</span>
          </div>
        </div>
        <button className="start-now-btn">START NOW</button>
      </div>

      {/* 3. Reward Program Banner */}
      <div className="sidebar-banner-card rewards-banner">
        <div className="rewards-header flex items-center justify-between">
          <span className="rewards-title">REWARD PROGRAM</span>
          <span className="rewards-chevron">➡️</span>
        </div>
        <div className="rewards-visual flex items-center justify-around">
          <div className="voucher-ticket t-10">
            <span className="ticket-val">10€</span>
          </div>
          <div className="wheel-spin">
            <span className="wheel-emoji">🎡</span>
          </div>
          <div className="voucher-ticket t-gpu">
            <span className="ticket-val">GPU</span>
          </div>
        </div>
      </div>

      {/* 4. Top 50 Leaderboard Component */}
      <div className="top-50-container flex-col">
        <div className="top-50-header flex items-center justify-center">
          <h4>TOP 50</h4>
        </div>

        {/* Console filter tabs */}
        <div className="console-filter-tabs flex w-full">
          <button 
            className={`console-tab flex items-center justify-center ${activeConsole === 'ALL' ? 'active-console' : ''}`}
            onClick={() => setActiveConsole('ALL')}
            title="All Platforms"
          >
            ALL
          </button>
          
          <button 
            className={`console-tab flex items-center justify-center ${activeConsole === 'PC' ? 'active-console' : ''}`}
            onClick={() => setActiveConsole('PC')}
            title="PC"
          >
            {/* PC Monitor Icon */}
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
              <rect x="2" y="3" width="20" height="13" rx="2"></rect>
              <line x1="12" y1="16" x2="12" y2="21"></line>
              <line x1="8" y1="21" x2="16" y2="21"></line>
            </svg>
          </button>

          <button 
            className={`console-tab flex items-center justify-center ${activeConsole === 'XBOX' ? 'active-console' : ''}`}
            onClick={() => setActiveConsole('XBOX')}
            title="Xbox"
          >
            {/* Xbox Controller Icon */}
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M8.2 8.2a4 4 0 0 1 7.6 0M8.2 15.8a4 4 0 0 0 7.6 0"></path>
            </svg>
          </button>

          <button 
            className={`console-tab flex items-center justify-center ${activeConsole === 'PS' ? 'active-console' : ''}`}
            onClick={() => setActiveConsole('PS')}
            title="Playstation"
          >
            {/* Playstation Controller D-Pad representation */}
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
              <path d="M6.5 12h11M12 6.5v11M12 12m-9 0a9 9 0 1 1 18 0"></path>
            </svg>
          </button>

          <button 
            className={`console-tab flex items-center justify-center ${activeConsole === 'SWITCH' ? 'active-console' : ''}`}
            onClick={() => setActiveConsole('SWITCH')}
            title="Nintendo Switch"
          >
            {/* Switch Joycon Layout representation */}
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
              <rect x="3" y="4" width="7" height="16" rx="2"></rect>
              <rect x="14" y="4" width="7" height="16" rx="2"></rect>
              <circle cx="6.5" cy="8" r="1" fill="currentColor"></circle>
              <circle cx="17.5" cy="16" r="1" fill="currentColor"></circle>
            </svg>
          </button>
        </div>

        {/* Popular / Coming soon tabs */}
        <div className="status-tabs flex w-full">
          <button 
            className={`status-tab flex items-center justify-center ${activeTab === 'POPULAR' ? 'active-status' : ''}`}
            onClick={() => setActiveTab('POPULAR')}
          >
            POPULAR
          </button>
          <button 
            className={`status-tab flex items-center justify-center ${activeTab === 'COMING' ? 'active-status' : ''}`}
            onClick={() => setActiveTab('COMING')}
          >
            COMING SOON
          </button>
        </div>

        {/* Games List */}
        <div className="sidebar-list">
          {getFilteredGames().map((game, index) => (
            <div key={game.rank || game.id} className="sidebar-item flex items-center justify-between">
              <div className="sidebar-item-left flex items-center gap-2">
                <span className="sidebar-rank">{String(index + 1).padStart(2, '0')}.</span>
                <img src={game.image} alt={game.title} className="sidebar-image" />
                <div className="sidebar-details flex-col">
                  <span className="sidebar-title" title={game.title}>{game.title}</span>
                  <span className="sidebar-store">{game.store || 'G2A'}</span>
                </div>
              </div>
              <div className="sidebar-price-box flex items-center justify-center">
                <span className="sidebar-price">{game.price === '--' ? 'N/A' : game.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
