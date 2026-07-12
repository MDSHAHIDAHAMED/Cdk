import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { newsCategories, newsListing } from '../data/viewPagesData';
import './ViewPages.css';

const NewsPage = () => {
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    if (category === 'All') return newsListing;
    return newsListing.filter((n) => n.category === category || n.category.includes(category));
  }, [category]);

  return (
    <div className="view-page news-view">
      <header className="news-intro">
        <h1>Allkeyshop Gaming News</h1>
        <nav className="catalog-breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <span>Category: Allkeyshop Gaming News</span>
        </nav>
      </header>

      <div className="news-cat-chips">
        {newsCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={category === cat ? 'is-active' : ''}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <section className="news-latest">
        <h2>Latest Gaming News</h2>
        <p className="news-latest-desc">
          Discover the latest Gaming Updates with AllKeyShop's Gaming News. Stay informed about free Games,
          Deals, Releases, Pre orders, and more.
        </p>

        <div className="news-listing">
          {filtered.map((article) => (
            <article key={article.id} className="news-listing-card">
              <img src={article.image} alt={article.title} />
              <div className="news-listing-body">
                <h3>{article.title}</h3>
                <div className="news-listing-meta">
                  <span>{article.time}</span>
                  <span style={{ color: article.color }}>{article.category}</span>
                </div>
                <p>{article.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default NewsPage;
