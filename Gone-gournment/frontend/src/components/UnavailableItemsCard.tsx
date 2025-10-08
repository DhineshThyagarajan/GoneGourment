import React from 'react';
import { UnavailableItemDto } from '../api/types';

interface Props {
  items: UnavailableItemDto[];
  loading: boolean;
  show: boolean;
  search: string;
  setSearch: (s: string) => void;
  brand: string;
  city: string;
}

const UnavailableItemsCard: React.FC<Props> = ({ items, loading, show, search, setSearch, brand, city }) => {
  if (!show) return null;

  return (
    <section className="card">
      <div className="card-header">
        <div className="card-title-group">
          <h2>Unavailable Items {brand && (city ? `– ${brand} / ${city}` : `– ${brand}`)}</h2>
          {loading && <span className="badge loading">Loading...</span>}
        </div>
        <input
          type="text"
          placeholder="Search items, codes, reasons, location..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="search-input"
          aria-label="Search unavailable items"
        />
      </div>
      <div className="card-body">
        {!loading && items.length === 0 && (
          <div className="empty-state">No unavailable items found.</div>
        )}
        {loading && (
          <div className="skeleton-list" aria-label="Loading unavailable items">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="skeleton-row" />
            ))}
          </div>
        )}
        {!loading && items.length > 0 && (
          <div className="table-wrapper" role="region" aria-label="Unavailable items table">
            <table className="items-table">
              <thead>
                <tr>
                  <th scope="col">Item Code</th>
                  <th scope="col">Item Name</th>
                  <th scope="col" className="col-reason">Reason</th>
                  <th scope="col">Location</th>
                  <th scope="col">City</th>
                  <th scope="col">Reported At</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={`${item.locationCode}-${item.itemCode}`}>
                    <td data-label="Item Code"><code>{item.itemCode}</code></td>
                    <td data-label="Item Name" className="cell-strong">{item.itemName}</td>
                    <td data-label="Reason" className="cell-reason" title={item.reason}>{item.reason}</td>
                    <td data-label="Location">{item.locationName}</td>
                    <td data-label="City">{item.city}</td>
                    <td data-label="Reported At">
                      <time dateTime={item.reportedAt}>{new Date(item.reportedAt).toLocaleString()}</time>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default UnavailableItemsCard;
