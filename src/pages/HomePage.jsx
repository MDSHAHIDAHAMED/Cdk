import FeaturedSlider from '../components/FeaturedSlider';
import NewsSection from '../components/NewsSection';
import Sidebar from '../components/Sidebar';
import GameList from '../components/GameList';
import { SeoSection, RewardBanner, TrustSection } from '../components/HomeExtras';
import { homeGameSections } from '../data/mockData';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <div className="content-grid">
        <div className="left-column flex-col">
          <FeaturedSlider />
          <NewsSection />

          <div className="home-lists">
            {homeGameSections.map((pair) => (
              <div key={pair[0].title} className="home-lists-row">
                {pair.map((section) => (
                  <GameList
                    key={section.title}
                    title={section.title}
                    games={section.games.slice(0, 8)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="right-column">
          <Sidebar />
        </div>
      </div>

      <SeoSection />
      <RewardBanner />
      <TrustSection />
    </div>
  );
};

export default HomePage;
