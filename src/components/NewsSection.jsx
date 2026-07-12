import { newsArticles } from '../data/mockData';
import './NewsSection.css';

const NewsSection = () => {
  const featured = newsArticles.slice(0, 2);
  const compact = newsArticles.slice(2, 8);

  return (
    <div className="news-section-container">
      <div className="news-header-bar flex items-center justify-center">
        <h3>NEWS</h3>
      </div>

      <div className="news-grid">
        <div className="news-featured-grid">
          {featured.map((item) => (
            <div key={item.id} className="news-card flex-col">
              <div className="news-card-image-wrapper">
                <img src={item.image} alt={item.title} className="news-card-image" />
              </div>
              <div className="news-card-content flex-col">
                <h4 className="news-card-title">{item.title}</h4>
                <div className="news-card-footer flex justify-between items-center">
                  <span className="news-card-time">{item.time} ago</span>
                  <span className="news-card-category" style={{ color: item.color }}>{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="news-compact-grid">
          {compact.map((item) => (
            <div key={item.id} className="news-compact-card flex items-center gap-3">
              <div className="news-compact-image-wrapper">
                <img src={item.image} alt={item.title} className="news-compact-image" />
              </div>
              <div className="news-compact-content flex-col">
                <h5 className="news-compact-title">{item.title}</h5>
                <div className="news-card-footer flex justify-between items-center">
                  <span className="news-card-time">{item.time}</span>
                  <span className="news-card-category" style={{ color: item.color }}>{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button type="button" className="show-more-news-btn">Show More Gaming News</button>
    </div>
  );
};

export default NewsSection;
