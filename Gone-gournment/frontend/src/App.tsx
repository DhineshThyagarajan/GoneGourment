import React, { useEffect, useMemo, useState } from 'react';
import { fetchBrands, fetchCities, fetchLocations, fetchUnavailableByCity, fetchUnavailableBulk } from './api/client';
import { BrandDto, LocationDto, UnavailableItemDto } from './api/types';
import UnavailableItemsCard from './components/UnavailableItemsCard';
import BrandCitySelector from './components/BrandCitySelector';
import BulkLocationSelector from './components/BulkLocationSelector';
import { getBrandTheme, getBrandCityBackground } from './theme/brandThemes';

const App: React.FC = () => {
  const [brands, setBrands] = useState<BrandDto[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [locations, setLocations] = useState<LocationDto[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [loadingMeta, setLoadingMeta] = useState(false);
  const [loadingItems, setLoadingItems] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<UnavailableItemDto[]>([]);
  const [search, setSearch] = useState('');
  const [bulkMode, setBulkMode] = useState(false);
  const [selectedLocationCodes, setSelectedLocationCodes] = useState<string[]>([]);

  const theme = getBrandTheme(selectedBrand);
  const cityTheme = !bulkMode ? getBrandCityBackground(selectedBrand, selectedCity) : undefined;

  // Apply theme class to body for full-page background & CSS variables
  useEffect(() => {
    const clsList = document.body.classList;
    Array.from(clsList).filter(c => c.startsWith('brand-theme-')).forEach(c => clsList.remove(c));
    if (theme) {
      clsList.add(theme.className);
    }
    const root = document.documentElement;
    if (theme) {
      root.style.setProperty('--accent', theme.accent);
      root.style.setProperty('--accent-alt', theme.accentAlt);
      root.style.setProperty('--accent-text', theme.textOnAccent);
      root.style.setProperty('--brand-header-gradient', theme.headerGradient);
      
      // Set brand/city background image
      const brandImage = cityTheme?.image || theme?.image;
      console.log('Brand:', selectedBrand, 'City:', selectedCity, 'CityTheme:', cityTheme, 'BrandImage:', brandImage);
      if (brandImage) {
        root.style.setProperty('--brand-bg-image', `url("${brandImage}")`);
        root.style.setProperty('--image-overlay-opacity', '1');
        root.style.setProperty('--card-opacity', '0.85');
        root.style.setProperty('--form-opacity', '0.90');
        console.log('Set background image:', brandImage);
      } else {
        root.style.removeProperty('--brand-bg-image');
        root.style.setProperty('--image-overlay-opacity', '0');
        root.style.setProperty('--card-opacity', '0.95');
        root.style.setProperty('--form-opacity', '0.95');
        console.log('No background image found');
      }
    } else {
      // No brand selected - show default gourmet background
      const defaultGourmetImage = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80';
      root.style.setProperty('--brand-bg-image', `url("${defaultGourmetImage}")`);
      root.style.setProperty('--image-overlay-opacity', '0.8');
      root.style.setProperty('--card-opacity', '0.88');
      root.style.setProperty('--form-opacity', '0.92');
      root.style.removeProperty('--accent');
      root.style.removeProperty('--accent-alt');
      root.style.removeProperty('--accent-text');
      root.style.removeProperty('--brand-header-gradient');
    }
    const pageBg = cityTheme?.background || theme?.background || '#f5f7fa';
    root.style.setProperty('--page-bg', pageBg);
    const overlay = cityTheme?.overlayGradient || theme?.overlayGradient || 'none';
    root.style.setProperty('--page-overlay', overlay);
  }, [theme, cityTheme]);

  // Clear dependent selections when brand changes
  useEffect(() => {
    setSelectedCity('');
    setItems([]);
    setSearch('');
    setSelectedLocationCodes([]);
  }, [selectedBrand]);

  // Clear items when city changes (fresh query needed)
  useEffect(() => {
    setItems([]);
    setSearch('');
  }, [selectedCity]);

  useEffect(() => {
    setLoadingMeta(true);
    fetchBrands()
      .then(b => setBrands(b))
      .catch(e => setError(e.message))
      .finally(() => setLoadingMeta(false));
  }, []);

  useEffect(() => {
    if (!selectedBrand) {
      setCities([]);
      setLocations([]);
      setSelectedLocationCodes([]);
      return;
    }
    setLoadingMeta(true);
    Promise.all([
      fetchCities(selectedBrand),
      fetchLocations(selectedBrand)
    ]).then(([c, locs]) => {
      setCities(c);
      setLocations(locs);
    }).catch(e => setError(e.message))
      .finally(() => setLoadingMeta(false));
  }, [selectedBrand]);

  useEffect(() => {
    if (!selectedBrand || !selectedCity) {
      if (!bulkMode) return;
    }
    if (!bulkMode) {
      setLoadingMeta(true);
      fetchLocations(selectedBrand, selectedCity)
        .then(locs => { setLocations(locs); setSelectedLocationCodes([]); })
        .catch(e => setError(e.message))
        .finally(() => setLoadingMeta(false));
    }
  }, [selectedBrand, selectedCity, bulkMode]);

  useEffect(() => {
    if (bulkMode && selectedBrand) {
      // When entering bulk mode ensure we have the full brand-wide location list (not city-filtered)
      setLoadingMeta(true);
      fetchLocations(selectedBrand)
        .then(locs => {
          setLocations(locs);
          // Clear any previous city filter & selection to avoid mismatch
          setSelectedCity('');
          setSelectedLocationCodes([]);
        })
        .catch(e => setError(e.message))
        .finally(() => setLoadingMeta(false));
    }
  }, [bulkMode, selectedBrand]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBrand) return;
    setLoadingItems(true);
    setError(null);
    try {
      let data: UnavailableItemDto[] = [];
      if (bulkMode) {
        if (selectedLocationCodes.length === 0) {
          setError('Select at least one location for bulk mode');
        } else {
          data = await fetchUnavailableBulk(selectedBrand, selectedLocationCodes);
        }
      } else if (selectedCity) {
        data = await fetchUnavailableByCity(selectedBrand, selectedCity);
      } else {
        setError('Select a city or enable bulk mode with locations');
      }
      setItems(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load items');
    } finally {
      setLoadingItems(false);
    }
  };

  const filteredItems = useMemo(() => {
    if (!search) return items;
    const s = search.toLowerCase();
    return items.filter(i =>
      i.itemName.toLowerCase().includes(s) ||
      i.itemCode.toLowerCase().includes(s) ||
      i.reason.toLowerCase().includes(s) ||
      i.locationName.toLowerCase().includes(s)
    );
  }, [items, search]);

  return (
    <div className="app-container">
      <header className="app-header" role="banner" style={ theme ? { background: 'var(--brand-header-gradient)' } : undefined }>
        <h1>{theme ? `${cityTheme?.landmarkEmoji ?? theme.emoji} ${theme.displayName}${cityTheme && selectedCity ? ` – ${selectedCity}` : ''}` : 'Gone Gourment'}</h1>
        {theme && (
          <p className="brand-tagline" aria-live="polite">
            {theme.description} {cityTheme?.taglineSuffix ? cityTheme.taglineSuffix : ''}
          </p>
        )}
      </header>
      <main>
        <BrandCitySelector
          brands={brands}
          cities={cities}
          selectedBrand={selectedBrand}
          selectedCity={selectedCity}
          onBrandChange={setSelectedBrand}
          onCityChange={setSelectedCity}
          onSubmit={handleSubmit}
          loading={loadingMeta}
          bulkMode={bulkMode}
        />
        <div className="mode-toggle-row">
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={bulkMode}
              onChange={e => {
                const enabled = e.target.checked;
                setBulkMode(enabled);
                setItems([]);
                setSelectedLocationCodes([]);
                if (enabled) { setSelectedCity(''); }
              }}
              disabled={!selectedBrand}
            />
            <span>Bulk Multi-Location Mode</span>
          </label>
          {bulkMode && <small className="hint">Select multiple locations below (max 500)</small>}
        </div>
        {bulkMode && (
          <BulkLocationSelector
            locations={locations}
            selectedLocationCodes={selectedLocationCodes}
            onChange={setSelectedLocationCodes}
            disabled={loadingMeta}
          />
        )}
        {error && <div className="alert error">{error}</div>}
        <UnavailableItemsCard
          items={filteredItems}
          loading={loadingItems}
          show={!!items.length || loadingItems}
          search={search}
          setSearch={setSearch}
          brand={selectedBrand}
          city={selectedCity}
        />
      </main>
      <footer className="app-footer">&copy; {new Date().getFullYear()} Gone Gourment</footer>
    </div>
  );
};

export default App;
