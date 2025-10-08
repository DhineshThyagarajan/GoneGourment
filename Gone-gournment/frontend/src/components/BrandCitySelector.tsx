import React from 'react';
import { BrandDto } from '../api/types';

interface Props {
  brands: BrandDto[];
  cities: string[];
  selectedBrand: string;
  selectedCity: string;
  onBrandChange: (c: string) => void;
  onCityChange: (c: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading?: boolean;
  bulkMode?: boolean; // new
}

const BrandCitySelector: React.FC<Props> = ({
  brands,
  cities,
  selectedBrand,
  selectedCity,
  onBrandChange,
  onCityChange,
  onSubmit,
  loading,
  bulkMode = false
}) => {
  return (
    <form className="selector-form" onSubmit={onSubmit}>
      <div className="form-row">
        <label htmlFor="brand">Brand</label>
        <select
          id="brand"
          value={selectedBrand}
          onChange={e => onBrandChange(e.target.value)}
          disabled={loading}
        >
          <option value="">Select brand...</option>
          {brands.map(b => (
            <option key={b.code} value={b.code}>{b.name}</option>
          ))}
        </select>
      </div>
      {!bulkMode && (
        <div className="form-row">
          <label htmlFor="city">City</label>
          <select
            id="city"
            value={selectedCity}
            onChange={e => onCityChange(e.target.value)}
            disabled={!selectedBrand || loading || !cities.length}
          >
            <option value="">Select city...</option>
            {cities.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      )}
      {bulkMode && (
        <div className="form-row">
          <label htmlFor="city" style={{opacity:.6}}>City (disabled in bulk mode)</label>
          <select id="city" disabled value="" aria-disabled="true">
            <option>All cities</option>
          </select>
        </div>
      )}
      <div className="form-row submit-row" style={{alignSelf:'flex-end'}}>
        <button type="submit" disabled={!selectedBrand || (!bulkMode && !selectedCity) || loading}>
          {loading ? 'Loading...' : bulkMode ? 'Fetch Selected Locations' : 'Fetch Unavailable Items'}
        </button>
      </div>
    </form>
  );
};

export default BrandCitySelector;
