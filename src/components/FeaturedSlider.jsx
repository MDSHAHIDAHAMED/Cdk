import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { slugifyTitle } from '../data/productData';
import './FeaturedSlider.css';

const FEATURED_GAMES = [
  {
    id: 'first-light',
    title: '007 FIRST LIGHT',
    releaseDate: '28/4/2026',
    discount: '30%',
    price: '49.25€',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=400&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=160&h=90&fit=crop'
  },
  {
    id: 'black-flag',
    title: "ASSASSIN'S CREED BLACK FLAG RESYNCED",
    releaseDate: '9/7/2026',
    discount: '15%',
    price: '47.29€',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=400&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=160&h=90&fit=crop'
  },
  {
    id: 'palworld',
    title: 'PALWORLD',
    releaseDate: '19/1/2026',
    discount: '25%',
    price: '18.24€',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&h=400&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=160&h=90&fit=crop'
  },
  {
    id: 'aincrad',
    title: 'ECHOES OF AINCRAD',
    releaseDate: '14/2/2026',
    discount: '10%',
    price: '47.14€',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&h=400&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=160&h=90&fit=crop'
  },
  {
    id: 'forza',
    title: 'FORZA HORIZON 6',
    releaseDate: '25/9/2026',
    discount: '20%',
    price: '45.07€',
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800&h=400&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=160&h=90&fit=crop'
  },
  {
    id: 'gothic',
    title: 'GOTHIC 1 REMAKE',
    releaseDate: '15/10/2026',
    discount: '5%',
    price: '26.48€',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=400&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=160&h=90&fit=crop'
  }
];

const FeaturedSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? FEATURED_GAMES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === FEATURED_GAMES.length - 1 ? 0 : prev + 1));
  };

  // Auto-play feature
  useEffect(() => {
    const slideTimer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(slideTimer);
  }, [currentIndex]);

  const currentGame = FEATURED_GAMES[currentIndex];

  return (
    <div className="featured-slider-container">
      {/* Slider Frame */}
      <div className="slider-frame">
        {/* Top Header Badge */}
        <div className="slider-header-badge">
          <span>FEATURED GAMES</span>
        </div>

        {/* Slide Image */}
        <div className="slide-content">
          <img src={currentGame.image} alt={currentGame.title} className="slide-image" />
          
          {/* Linear Gradients overlay for texts */}
          <div className="slide-overlay">
            <div className="title-text-overlay">
              <span className="subtitle-brand">007</span>
              <h2 className="main-title">{currentGame.title}</h2>
            </div>
          </div>

          {/* Left / Right Nav Arrows */}
          <button className="slider-arrow arrow-left" onClick={prevSlide}>
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none">
              <path d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          <button className="slider-arrow arrow-right" onClick={nextSlide}>
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none">
              <path d="M9 18l7-7-7-7"></path>
            </svg>
          </button>

          {/* Bottom Left: Released Date */}
          <div className="released-date-badge">
            RELEASED ON {currentGame.releaseDate}
          </div>

          {/* Bottom Right: Discount Comparison Box */}
          <div className="price-tag-badge flex">
            <div className="discount-portion flex items-center justify-center">
              {currentGame.discount} OFF
            </div>
            <div className="price-portion flex items-center justify-center">
              {currentGame.price}
            </div>
            <Link
              to={`/product/${slugifyTitle(currentGame.title)}`}
              className="compare-portion flex items-center justify-center"
            >
              COMPARE PRICES
            </Link>
          </div>
        </div>
      </div>

      {/* Thumbnails Row */}
      <div className="slider-thumbnails-row">
        {FEATURED_GAMES.map((game, index) => (
          <div
            key={game.id}
            className={`thumbnail-card ${index === currentIndex ? 'active-thumbnail' : ''}`}
            onClick={() => setCurrentIndex(index)}
          >
            <img src={game.thumbnail} alt={game.title} className="thumbnail-img" />
            <div className="thumbnail-overlay">
              <span className="thumbnail-title">{game.title.replace("ASSASSIN'S CREED ", "").substring(0, 15)}...</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedSlider;
