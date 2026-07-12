import CatalogPage from '../components/CatalogPage';
import { prepaidProducts } from '../data/mockData';

const SubscriptionsPage = () => (
  <CatalogPage
    title="Subscriptions"
    breadcrumb="Subscriptions"
    description="Compare Game Pass, PS Plus, Spotify, YouTube Premium and more subscription codes at the best market prices."
    products={prepaidProducts.filter((p) => p.title.toLowerCase().includes('subscription'))}
    activeProductType="Prepaids"
  />
);

export default SubscriptionsPage;
