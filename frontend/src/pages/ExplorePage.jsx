import { useState, useEffect, useMemo } from 'react';
import { FEATURED_DESTINATIONS } from '../data/destinations';
import { getDestinations } from '../services/api';
import DestinationCard from '../components/DestinationCard';
import './ExplorePage.css';

const CATEGORIES = ['All', 'Coastal', 'Alpine', 'Cultural', 'Island', 'Desert'];

const SORT_OPTIONS = [
  { value: 'curated', label: 'Curated (Default)' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Highest Rated (★ 5.0)' },
  { value: 'reviews-desc', label: 'Most Reviewed' },
];

const RATING_OPTIONS = [
  { value: 0, label: 'Any Rating' },
  { value: 4.5, label: '★ 4.5 & above' },
  { value: 4.8, label: '★ 4.8 & above' },
  { value: 4.9, label: '★ 4.9 & above' },
];

function ExplorePage({ searchQuery = '', favorites = [], onToggleFavorite, onSelectDestination }) {
  // Master list of enclaves (loaded from MySQL / Spring Boot API)
  const [destinations, setDestinations] = useState(FEATURED_DESTINATIONS);
  const [isLoading, setIsLoading] = useState(false);

  // Filter States
  const [search, setSearch] = useState(searchQuery);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(1000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('curated');

  // Fetch live from Spring Boot backend on mount
  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setIsLoading(true);
      const liveData = await getDestinations();
      if (isMounted && liveData && liveData.length > 0) {
        setDestinations(liveData);
      }
      if (isMounted) setIsLoading(false);
    }
    loadData();
    return () => { isMounted = false; };
  }, []);

  // Update search if parent searchQuery prop changes (e.g. from Hero search console)
  useEffect(() => {
    if (searchQuery) setSearch(searchQuery);
  }, [searchQuery]);

  // 💡 MEMOIZED MULTI-STAGE FILTERING & SORTING PIPELINE
  const filteredDestinations = useMemo(() => {
    let result = [...destinations];

    // 1. Text Search Filter (Title & Location)
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (dest) => dest.title.toLowerCase().includes(q) || dest.location.toLowerCase().includes(q)
      );
    }

    // 2. Category Filter
    if (selectedCategory !== 'All') {
      result = result.filter(
        (dest) => dest.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // 3. Price Ceiling Filter
    result = result.filter((dest) => Number(dest.price) <= maxPrice);

    // 4. Rating Floor Filter
    if (minRating > 0) {
      result = result.filter((dest) => Number(dest.rating) >= minRating);
    }

    // 5. Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case 'price-desc':
        result.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case 'rating-desc':
        result.sort((a, b) => Number(b.rating) - Number(a.rating));
        break;
      case 'reviews-desc':
        result.sort((a, b) => Number(b.reviewsCount) - Number(a.reviewsCount));
        break;
      default:
        // 'curated': keep default original order
        break;
    }

    return result;
  }, [destinations, search, selectedCategory, maxPrice, minRating, sortBy]);

  // Check if any non-default filters are active
  const isFiltered = search !== '' || selectedCategory !== 'All' || maxPrice < 1000 || minRating > 0 || sortBy !== 'curated';

  const handleResetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setMaxPrice(1000);
    setMinRating(0);
    setSortBy('curated');
  };

  return (
    <div className="explore-page">
      {/* BANNER */}
      <div className="explore-banner">
        <div className="explore-banner-container">
          <span className="explore-eyebrow">WORLDWIDE DIRECTORY</span>
          <h1 className="explore-title">Explore Global Enclaves</h1>
          <p className="explore-subtitle">
            Search and filter across our verified portfolio of coastal sanctuaries, alpine estates, and architectural masterworks.
          </p>
        </div>
      </div>

      <div className="explore-container">
        
        {/* ARCHITECTURAL FILTER CONSOLE */}
        <div className="filter-console-card">
          
          {/* ROW 1: SEARCH & CATEGORY PILLS */}
          <div className="console-top-row">
            {/* SEARCH INPUT */}
            <div className="console-search-box">
              <span className="console-search-icon">🔍</span>
              <input 
                type="text"
                placeholder="Search enclave title or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button className="console-clear-btn" onClick={() => setSearch('')}>✕</button>
              )}
            </div>

            {/* CATEGORY PILLS */}
            <div className="console-category-strip">
              {CATEGORIES.map((cat) => (
                <button 
                  key={cat}
                  className={`console-cat-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="console-divider"></div>

          {/* ROW 2: CONTROLS (PRICE RANGE, RATING, SORT, RESET) */}
          <div className="console-controls-grid">
            
            {/* 1. PRICE SLIDER */}
            <div className="console-control-group">
              <div className="control-label-row">
                <label>MAX NIGHTLY INVESTMENT</label>
                <span className="control-val-badge">Up to ${maxPrice}</span>
              </div>
              <input 
                type="range"
                min="200"
                max="1000"
                step="25"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="price-range-slider"
              />
              <div className="slider-ticks">
                <span>$200</span>
                <span>$600</span>
                <span>$1,000</span>
              </div>
            </div>

            {/* 2. MINIMUM RATING */}
            <div className="console-control-group">
              <label>MINIMUM RATING</label>
              <select 
                value={minRating} 
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="console-select"
              >
                {RATING_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* 3. SORT BY */}
            <div className="console-control-group">
              <label>SORT ORDER</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="console-select"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* 4. RESET BUTTON */}
            <div className="console-control-group reset-group">
              {isFiltered ? (
                <button className="console-reset-btn active" onClick={handleResetFilters}>
                  ↺ Reset Filters
                </button>
              ) : (
                <span className="console-status-text">✓ Showing all</span>
              )}
            </div>

          </div>

        </div>

        {/* RESULTS METRICS BAR */}
        <div className="results-metrics-bar">
          <span className="results-count">
            Found <strong>{filteredDestinations.length}</strong> of {destinations.length} sovereign enclaves
          </span>
          {isLoading && <span className="results-loading-pill">Connecting to MySQL...</span>}
        </div>

        {/* DESTINATIONS GRID */}
        {filteredDestinations.length > 0 ? (
          <div className="destinations-grid">
            {filteredDestinations.map((dest) => (
              <DestinationCard 
                key={dest.id}
                destination={dest}
                isFavorite={favorites.includes(dest.id)}
                onToggleFavorite={() => onToggleFavorite(dest.id)}
                onSelect={() => onSelectDestination(dest)}
              />
            ))}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="explore-empty-state">
            <span className="empty-state-icon">🏛️</span>
            <h3>No Sovereign Enclaves Match Your Criteria</h3>
            <p>
              Try widening your price threshold, removing specific keywords, or resetting all filters.
            </p>
            <button className="empty-reset-btn" onClick={handleResetFilters}>
              Reset All Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default ExplorePage;
