import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductBySlug } from '../data/productData';
import { newsArticles, topGames } from '../data/mockData';
import './ProductPage.css';

const INFO_TABS = ['Info', 'About', 'Edition', 'News', 'Feed'];
const OFFER_TABS = ['Offers', 'Price History', 'Accounts', 'Franchise', 'Similar Games'];
const PLATFORMS = ['PC', 'PS5', 'Xbox Series', 'Switch 2'];

const ProductPage = () => {
  const { slug } = useParams();
  const product = useMemo(() => getProductBySlug(slug || 'gta-6-ps5'), [slug]);

  const [galleryIndex, setGalleryIndex] = useState(0);
  const [infoTab, setInfoTab] = useState('Info');
  const [platform, setPlatform] = useState(product.platformLabel === 'PS5' ? 'PS5' : 'PC');
  const [offerTab, setOfferTab] = useState('Offers');
  const [copiedId, setCopiedId] = useState(null);

  const media = product.gallery[galleryIndex] || product.gallery[0];

  const prevMedia = () => {
    setGalleryIndex((i) => (i === 0 ? product.gallery.length - 1 : i - 1));
  };

  const nextMedia = () => {
    setGalleryIndex((i) => (i === product.gallery.length - 1 ? 0 : i + 1));
  };

  const copyCoupon = (id, code) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const visibleOffers = product.offers.filter((o) => {
    if (offerTab === 'Accounts') return o.isAccount;
    if (offerTab === 'Offers') return !o.isAccount;
    return true;
  });

  return (
    <div className="product-page">
      <div className="product-top-grid">
        {/* Media column */}
        <aside className="product-media">
          <span className="platform-pill">{product.platformLabel}</span>
          <div className="media-stage">
            <img src={media.src} alt={media.label} />
            {media.type === 'video' && (
              <div className="media-play">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            )}
            <button type="button" className="media-nav media-prev" onClick={prevMedia}>‹</button>
            <button type="button" className="media-nav media-next" onClick={nextMedia}>›</button>
            <span className="media-counter">{galleryIndex + 1} / {product.gallery.length}</span>
          </div>

          <div className="media-thumbs">
            {product.gallery.map((item, idx) => (
              <button
                key={item.label + idx}
                type="button"
                className={`media-thumb${idx === galleryIndex ? ' is-active' : ''}`}
                onClick={() => setGalleryIndex(idx)}
              >
                <img src={item.src} alt={item.label} />
                {item.type === 'video' && <span className="thumb-play">▶</span>}
              </button>
            ))}
          </div>

          <div className="media-actions">
            <button type="button">Lists & Alerts</button>
            <button type="button">Price Evolution</button>
          </div>
          <div className="media-social">
            <span>♥ {product.likes}</span>
            <span>💬 {product.comments.length}</span>
            <span>☆ 5</span>
          </div>
        </aside>

        {/* Main info */}
        <section className="product-main">
          <h1>{product.headline}</h1>

          <div className="info-tabs">
            {INFO_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                className={infoTab === tab ? 'is-active' : ''}
                onClick={() => setInfoTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {infoTab === 'Info' && (
            <div className="info-panel">
              <h2>What is a {product.title} {product.platformLabel} key?</h2>
              <p>{product.aboutKey}</p>
              <h2>What is the best {product.title} price for {product.platformLabel}?</h2>
              <p>{product.aboutPrice}</p>

              <div className="meta-grid">
                <div><span>Release date</span><strong>{product.releaseDate}</strong></div>
                <div><span>Official website</span><strong>{product.website}</strong></div>
                <div><span>Developer</span><strong>{product.developer}</strong></div>
                <div><span>Publisher</span><strong>{product.publisher}</strong></div>
                <div><span>Activation</span><strong>{product.activation}</strong></div>
                <div><span>PEGI</span><strong>{product.pegi}</strong></div>
                <div className="meta-wide">
                  <span>Platforms</span>
                  <strong>{product.platforms.join(', ')}</strong>
                </div>
                <div className="meta-wide">
                  <span>Tags</span>
                  <div className="tag-row">
                    {product.tags.map((tag) => (
                      <span key={tag} className="tag-pill">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {infoTab === 'About' && (
            <div className="info-panel">
              <h2>About {product.title}</h2>
              <p>{product.aboutGame}</p>
              <ul className="about-bullets">
                {product.aboutBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          )}

          {infoTab === 'Edition' && (
            <div className="info-panel">
              {product.editions.map((ed) => (
                <div key={ed.name} className="edition-block">
                  <h2>{ed.name}</h2>
                  <ul className="about-bullets">
                    {ed.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {infoTab === 'News' && (
            <div className="info-panel related-news-grid">
              {product.relatedNews.map((n) => (
                <article key={n.id} className="related-news-card">
                  <img src={n.image} alt={n.title} />
                  <div>
                    <h3>{n.title}</h3>
                    <div className="related-news-meta">
                      <span>{n.time}</span>
                      <span>{n.category}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {infoTab === 'Feed' && (
            <div className="info-panel">
              <ul className="feed-list">
                {product.relatedNews.map((n) => (
                  <li key={n.id}>
                    <span>{n.time}</span>
                    <p>{n.title}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Right widgets */}
        <aside className="product-aside">
          <div className="spin-banner">
            <strong>Reward Program</strong>
            <p>Spin the wheel and win gift cards</p>
            <Link to="/rewards" className="spin-btn">Participate</Link>
          </div>

          <div className="aside-news">
            <div className="aside-news-head">
              <h4>News</h4>
              <Link to="/news">Show more</Link>
            </div>
            {newsArticles.slice(0, 5).map((n) => (
              <div key={n.id} className="aside-news-item">
                <img src={n.image} alt="" />
                <div>
                  <p>{n.title}</p>
                  <span>{n.time} ago</span>
                </div>
              </div>
            ))}
          </div>

          <div className="aside-top50">
            <h4>TOP 50</h4>
            {topGames.slice(0, 6).map((g) => (
              <Link key={g.rank} to={`/product/${slugify(g.title)}`} className="aside-top-row">
                <span>{String(g.rank).padStart(2, '0')}.</span>
                <img src={g.image} alt="" />
                <div>
                  <strong>{g.title}</strong>
                  <em>{g.store}</em>
                </div>
                <b>{g.price}</b>
              </Link>
            ))}
          </div>
        </aside>
      </div>

      {/* Gift cards promo */}
      <div className="gift-promo">
        <div>
          <strong>BUY PSN GIFT CARDS AND SAVE MONEY</strong>
          <p>Stack prepaid discounts with marketplace offers</p>
        </div>
        <Link to="/gift-cards" className="gift-promo-btn">Compare prices</Link>
      </div>

      {/* Offers section */}
      <section className="offers-section">
        <div className="platform-tabs">
          {PLATFORMS.map((p) => (
            <button
              key={p}
              type="button"
              className={platform === p ? 'is-active' : ''}
              onClick={() => setPlatform(p)}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="offer-tabs">
          {OFFER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={offerTab === tab ? 'is-active' : ''}
              onClick={() => setOfferTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {(offerTab === 'Offers' || offerTab === 'Accounts') && (
          <>
            <div className="offer-filters">
              {['Store', 'Region', 'Edition', 'Activation Platform', 'Product Type'].map((f) => (
                <button key={f} type="button">{f} ▾</button>
              ))}
              <span className="fees-label">Fees Incl.</span>
            </div>

            <div className="offers-layout">
              <div className="offers-list">
                {visibleOffers.map((offer, idx) => (
                  <div key={offer.id}>
                    {idx === 2 && (
                      <div className="offer-tip">
                        Tip: Save up to 20% with discounted prepaid gift cards before checkout.
                      </div>
                    )}
                    <article className="offer-row">
                      <div className="offer-merchant">
                        <strong>{offer.merchant}</strong>
                        <span>★ {offer.rating} ({offer.reviews})</span>
                      </div>
                      <div className="offer-platform">
                        <span>{offer.platform}</span>
                        <em>{offer.region}</em>
                      </div>
                      <div className="offer-edition">{offer.edition}</div>
                      <div className="offer-old">{offer.oldPrice}</div>
                      <div className="offer-coupon">
                        {offer.coupon ? (
                          <>
                            <span className="coupon-off">{offer.couponOff}</span>
                            <button
                              type="button"
                              className="coupon-code"
                              onClick={() => copyCoupon(offer.id, offer.coupon)}
                            >
                              {copiedId === offer.id ? 'Copied' : offer.coupon}
                            </button>
                          </>
                        ) : (
                          <span className="no-coupon">—</span>
                        )}
                      </div>
                      <a href="#" className="offer-price">
                        {offer.price}
                        <span>›</span>
                      </a>
                    </article>
                  </div>
                ))}
                <button type="button" className="show-all-offers">Show all offers</button>
              </div>

              <aside className="similar-aside">
                <h4>Similar Games</h4>
                {product.similar.map((g) => (
                  <Link key={g.id} to={`/product/${slugify(g.title)}`} className="similar-row">
                    <img src={g.image} alt="" />
                    <div>
                      <strong>{g.title}</strong>
                      <em>{g.store}</em>
                    </div>
                    <b>{g.price}</b>
                  </Link>
                ))}
              </aside>
            </div>
          </>
        )}

        {offerTab === 'Price History' && (
          <div className="history-panel">
            <h3>Price and Historical Lows</h3>
            <p>Track {product.title} price trends and get alerts when it drops to your target price.</p>
            <div className="history-empty">No history yet — we don’t know enough about this product’s price history.</div>
          </div>
        )}

        {offerTab === 'Franchise' && (
          <div className="mini-grid">
            {product.franchise.map((g) => (
              <Link key={g.id} to={`/product/${slugify(g.title)}`} className="mini-card">
                <img src={g.image} alt="" />
                <strong>{g.title}</strong>
                <b>{g.price}</b>
              </Link>
            ))}
          </div>
        )}

        {offerTab === 'Similar Games' && (
          <div className="mini-grid">
            {product.similar.map((g) => (
              <Link key={g.id} to={`/product/${slugify(g.title)}`} className="mini-card">
                <img src={g.image} alt="" />
                <strong>{g.title}</strong>
                <b>{g.price}</b>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Comments */}
      <section className="comments-section">
        <h3>{product.comments.length} comments</h3>
        <div className="comment-login">You must be logged in to post a comment.</div>
        {product.comments.map((c) => (
          <article key={c.id} className="comment-card">
            <div className="comment-head">
              <strong>{c.user}</strong>
              <span>{'★'.repeat(c.stars)}</span>
              <em>{c.time}</em>
            </div>
            <p>{c.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
};

function slugify(title) {
  return String(title || '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default ProductPage;
