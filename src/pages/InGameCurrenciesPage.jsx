import CatalogPage from '../components/CatalogPage';
import { prepaidProducts } from '../data/mockData';

const InGameCurrenciesPage = () => (
  <CatalogPage
    title="In-Game Currencies"
    breadcrumb="In-Game Currencies"
    description="Top up Valorant Points, Robux, Riot Points and more. Compare in-game currency packs across sellers."
    products={prepaidProducts.filter((p) =>
      /valorant|robux|riot|fc points/i.test(p.title)
    )}
    activeProductType="Prepaids"
  />
);

export default InGameCurrenciesPage;
