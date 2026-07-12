import CatalogPage from '../components/CatalogPage';
import { gameProducts } from '../data/mockData';

const GamesPage = () => (
  <CatalogPage
    title="Games"
    breadcrumb="Games"
    description="Compare CD keys and game codes across trusted sellers. Track Steam, Xbox, PlayStation and Nintendo prices in one place."
    products={gameProducts}
    activeProductType="Games"
    showPrepaidTabs={false}
  />
);

export default GamesPage;
