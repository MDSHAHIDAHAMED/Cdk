import CatalogPage from '../components/CatalogPage';
import { prepaidProducts } from '../data/mockData';

const PrepaidsPage = () => (
  <CatalogPage
    title="Prepaid Cards"
    breadcrumb="Prepaid Cards"
    description="Find the best deals on gift cards and prepaid top-ups. We compare trusted shops in real time for gaming, streaming, and shopping. Get your code instantly at the lowest price!"
    products={prepaidProducts}
    activeProductType="Prepaids"
  />
);

export default PrepaidsPage;
