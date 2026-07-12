import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { prepaidTabs, productTypes } from '../data/mockData';
import { slugifyTitle } from '../data/productData';
import './CatalogPage.css';

const CatalogPage = ({
  title,
  breadcrumb,
  description,
  products,
  activeProductType = 'Prepaids',
  showPrepaidTabs = true,
}) => {
  const location = useLocation();
  const [selectedType, setSelectedType] = useState(activeProductType);

  return (
    <div className="catalog-page">
      <nav className="catalog-breadcrumb">
        <Link to="/">Allkeyshop</Link>
        <span>›</span>
        <span>{breadcrumb || title}</span>
      </nav>

      <header className="catalog-header">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>

      <div className="catalog-layout">
        <aside className="catalog-filters">
          <div className="filter-search">
            <input type="search" placeholder="Search games..." />
          </div>

          <div className="filter-block">
            <button type="button" className="filter-toggle">
              Activation Country
              <span>SG ▾</span>
            </button>
          </div>

          <div className="filter-block is-open">
            <div className="filter-toggle">Product Type</div>
            <div className="filter-options">
              {productTypes.map((type) => (
                <label key={type} className="filter-radio">
                  <input
                    type="radio"
                    name="product-type"
                    checked={selectedType === type}
                    onChange={() => setSelectedType(type)}
                  />
                  <span>{type}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-block">
            <button type="button" className="filter-toggle">
              Prepaid Type <span>▾</span>
            </button>
          </div>

          <div className="filter-block">
            <button type="button" className="filter-toggle">
              Price <span>▾</span>
            </button>
          </div>
        </aside>

        <section className="catalog-main">
          {showPrepaidTabs && (
            <div className="catalog-tabs">
              {prepaidTabs.map((tab) => (
                <Link
                  key={tab.path}
                  to={tab.path}
                  className={`catalog-tab${location.pathname === tab.path ? ' is-active' : ''}`}
                >
                  {tab.label}
                </Link>
              ))}
            </div>
          )}

          <div className="catalog-toolbar">
            <button type="button" className="clear-filters">Clear all filters</button>
            <span className="active-chip">Product Type: {selectedType}</span>
            <div className="toolbar-right">
              <label>
                Sort by:
                <select defaultValue="popular">
                  <option value="popular">Most popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <Link
                key={product.id}
                to={`/product/${slugifyTitle(product.title)}`}
                className="product-card"
              >
                <div className="product-card-media">
                  <img src={product.image} alt={product.title} />
                </div>
                <div className="product-card-body">
                  <h3>{product.title}</h3>
                  <p className="product-region">Redeemable in {product.region}</p>
                  <div className="product-offers">
                    {product.offers.map((offer) => (
                      <div key={offer.label} className="product-offer">
                        <span>{offer.label}</span>
                        <strong className={offer.price.includes('stock') ? 'oos' : ''}>
                          {offer.price}
                        </strong>
                      </div>
                    ))}
                  </div>
                  <span className="view-offers">
                    View all {product.offerCount} offers
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="catalog-pagination">
            <button type="button" disabled>Previous</button>
            <button type="button" className="is-active">1</button>
            <button type="button">2</button>
            <button type="button">3</button>
            <button type="button">4</button>
            <span>…</span>
            <button type="button">16</button>
            <button type="button">Next</button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CatalogPage;
