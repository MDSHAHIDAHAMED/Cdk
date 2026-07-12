import { Link } from 'react-router-dom';
import { slugifyTitle } from '../data/productData';
import './GameRow.css';

const GameRow = ({ game }) => {
  const slug = slugifyTitle(game.title);

  return (
    <Link to={`/product/${slug}`} className="game-row flex items-center justify-between">
      <div className="game-info flex items-center gap-3">
        <img src={game.image} alt={game.title} className="game-image" />
        <div className="game-details flex-col">
          <span className="game-title">{game.title}</span>
          <span className="game-store">{game.store}</span>
          {game.date && <span className="game-date">{game.date}</span>}
        </div>
      </div>
      <div className="game-price flex items-center justify-center">
        {game.price}
      </div>
    </Link>
  );
};

export default GameRow;
