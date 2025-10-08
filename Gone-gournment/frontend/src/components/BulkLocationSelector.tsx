import React from 'react';
import { LocationDto } from '../api/types';

interface Props {
  locations: LocationDto[];
  selectedLocationCodes: string[];
  onChange: (codes: string[]) => void;
  disabled?: boolean;
  max?: number;
}

const BulkLocationSelector: React.FC<Props> = ({ locations, selectedLocationCodes, onChange, disabled, max = 500 }) => {
  const toggle = (code: string) => {
    if (disabled) return;
    if (selectedLocationCodes.includes(code)) {
      onChange(selectedLocationCodes.filter(c => c !== code));
    } else {
      if (selectedLocationCodes.length >= max) return; // silently ignore over-limit
      onChange([...selectedLocationCodes, code]);
    }
  };

  const allSelected = selectedLocationCodes.length === locations.length && locations.length > 0;
  const toggleAll = () => {
    if (disabled) return;
    if (allSelected) onChange([]);
    else onChange(locations.map(l => l.locationCode));
  };

  return (
    <div className="bulk-selector">
      <div className="bulk-selector-header">
        <div className="bulk-selector-title">Locations ({selectedLocationCodes.length}/{locations.length})</div>
        <button type="button" className="link-btn" onClick={toggleAll} disabled={disabled || locations.length === 0}>
          {allSelected ? 'Clear All' : 'Select All'}
        </button>
      </div>
      <div className="bulk-location-list" role="group" aria-label="Locations multi-select">
        {locations.map(loc => {
          const checked = selectedLocationCodes.includes(loc.locationCode);
          return (
            <label key={loc.locationCode} className={`location-chip${checked ? ' selected' : ''}`}>
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(loc.locationCode)}
                disabled={disabled}
                aria-label={`Select location ${loc.name}`}
              />
              <span className="chip-name">{loc.name}</span>
              <span className="chip-code">{loc.locationCode}</span>
            </label>
          );
        })}
        {locations.length === 0 && <div className="empty-locations">No locations for selection.</div>}
      </div>
      {selectedLocationCodes.length >= max && (
        <div className="limit-hint">Maximum of {max} locations reached.</div>
      )}
    </div>
  );
};

export default BulkLocationSelector;

