import React from 'react';
import GameRow from './GameRow';
import './GameList.css';

const GameList = ({ title, games }) => {
  return (
    <div className="game-list-container flex-col">
      <div className="game-list-header flex items-center justify-center">
        <h2>{title}</h2>
      </div>
      <div className="game-list-content">
        {games.map(game => (
          <GameRow key={game.id} game={game} />
        ))}
      </div>
      <button className="show-more-btn">Show More</button>
    </div>
  );
};

export default GameList;
