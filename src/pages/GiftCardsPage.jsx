import CatalogPage from '../components/CatalogPage';
import { prepaidProducts } from '../data/mockData';

const GiftCardsPage = () => (
  <CatalogPage
    title="Gift Cards"
    breadcrumb="Gift Cards"
    description="Save on Steam, PlayStation, Xbox, Amazon and more gift cards. Instant delivery from verified merchants."
    products={prepaidProducts.filter((p) => p.title.toLowerCase().includes('gift'))}
    activeProductType="Prepaids"
  />
);

export default GiftCardsPage;
