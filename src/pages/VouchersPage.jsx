import { useMemo, useState } from 'react';
import { voucherList, voucherMerchants } from '../data/viewPagesData';
import './ViewPages.css';

const SORTS = ['Recently Added', 'Most popular', 'Alphabetical', 'High discount'];

const VouchersPage = () => {
  const [merchant, setMerchant] = useState('All');
  const [sort, setSort] = useState('Recently Added');
  const [copied, setCopied] = useState(null);

  const filtered = useMemo(() => {
    let list = voucherList.filter((v) => merchant === 'All' || v.merchant === merchant);
    if (sort === 'High discount') list = [...list].sort((a, b) => b.discount - a.discount);
    if (sort === 'Alphabetical') list = [...list].sort((a, b) => a.merchant.localeCompare(b.merchant));
    if (sort === 'Most popular') list = [...list].sort((a, b) => b.products - a.products);
    return list;
  }, [merchant, sort]);

  const copyCode = (id, code) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(id);
    setTimeout(() => setCopied(null), 1400);
  };

  return (
    <div className="view-page vouchers-view">
      <header className="vouchers-intro">
        <h1>Discount codes and coupons for July 2026</h1>
        <p>
          Smart gamers use AllKeyShop.com to find the best prices and the most valuable discount codes.
          Save money on PC, PS5, Xbox, and Nintendo Switch games with exclusive deals and verified vouchers.
        </p>
      </header>

      <div className="voucher-merchant-chips">
        {voucherMerchants.map((m) => (
          <button
            key={m}
            type="button"
            className={merchant === m ? 'is-active' : ''}
            onClick={() => setMerchant(m)}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="voucher-toolbar">
        <strong>We found {filtered.length} results</strong>
        <div className="voucher-sorts">
          {SORTS.map((s) => (
            <button
              key={s}
              type="button"
              className={sort === s ? 'is-active' : ''}
              onClick={() => setSort(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="voucher-rows">
        {filtered.map((v) => (
          <article key={v.id} className="voucher-row">
            <div className="voucher-merchant-logo" style={{ background: v.color }}>
              {v.merchant.slice(0, 1)}
            </div>
            <div className="voucher-main">
              <strong>{v.scope}</strong>
              <span>{v.merchant} · Selected Products ({v.products})</span>
            </div>
            <div className="voucher-discount">{v.discount}% off</div>
            <button
              type="button"
              className="voucher-code-btn"
              onClick={() => copyCode(v.id, v.code)}
            >
              {copied === v.id ? 'Copied!' : v.code}
            </button>
            <button type="button" className="voucher-shop-btn">Go to Shop</button>
          </article>
        ))}
      </div>
    </div>
  );
};

export default VouchersPage;
