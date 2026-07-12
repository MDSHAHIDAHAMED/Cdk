import CatalogPage from '../components/CatalogPage';
import { gameProducts, prepaidProducts } from '../data/mockData';

const ProductsPage = () => (
  <CatalogPage
    title="All Products"
    breadcrumb="All Products"
    description="Browse games, prepaid cards, gift cards, subscriptions and in-game currencies with live price comparison."
    products={[...gameProducts.slice(0, 4), ...prepaidProducts.slice(0, 8)]}
    activeProductType="All products"
  />
);

export default ProductsPage;
