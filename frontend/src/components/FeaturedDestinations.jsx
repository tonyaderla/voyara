import { useState, useEffect } from 'react';
import { FEATURED_DESTINATIONS } from '../data/destinations';
import { getDestinations } from '../services/api';
import DestinationCard from './DestinationCard';
import './FeaturedDestinations.css';

const CATEGORIES = ['All', 'Coastal', 'Cultural', 'Mountain', 'Island', 'Nature', 'Winter'];

// 💡 CONCEPT: Receive 'onSelectDestination' function
function FeaturedDestinations({ searchQuery = '', favorites = [], onToggleFavorite, onSelectDestination }) {
  const [destinations, setDestinations] = useState(FEATURED_DESTINATIONS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(false);

  // 💡 LIVE FETCH: Load verified enclaves from Spring Boot + MySQL on mount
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

  const filteredDestinations = destinations.filter((dest) => {
    const matchesCategory = selectedCategory === 'All' || 
      dest.category.toLowerCase() === selectedCategory.toLowerCase();
    const cleanQuery = searchQuery.trim().toLowerCase();
    const matchesSearch = cleanQuery === '' ||
      dest.title.toLowerCase().includes(cleanQuery) ||
      dest.location.toLowerCase().includes(cleanQuery);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="featured-section">
      <div className="featured-container">
        
        {/* SECTION HEADER */}
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Handpicked Escapes</span>
            <h2 className="section-title">Trending Destinations</h2>
            <p className="section-desc">
              {searchQuery ? (
                <span>Showing search results for &quot;<strong>{searchQuery}</strong>&quot;</span>
              ) : (
                'Explore the top-rated destinations our travelers can\'t stop talking about this season.'
              )}
            </p>
          </div>
          <button className="view-all-btn">
            View All Destinations →
          </button>
        </div>

        {/* CATEGORY FILTER PILLS */}
        <div className="category-filter-bar">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* RESULTS COUNT */}
        <div style={{ marginBottom: '24px', fontSize: '0.9rem', color: '#64748b' }}>
          Found <strong>{filteredDestinations.length}</strong> {filteredDestinations.length === 1 ? 'destination' : 'destinations'}
        </div>

        {/* DESTINATIONS GRID */}
        <div className="destinations-grid">
          {filteredDestinations.map((destination) => (
            <DestinationCard 
              key={destination.id} 
              destination={destination}
              isFavorite={favorites.includes(destination.id)}
              onToggleFavorite={() => onToggleFavorite(destination.id)}
              // 💡 Pass the selected destination up to App.jsx!
              onSelect={() => onSelectDestination(destination)}
            />
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredDestinations.length === 0 && (
          <div className="empty-state">
            <p style={{ fontSize: '1.25rem', fontWeight: 600, color: '#0f172a' }}>
              🔍 No destinations matched &quot;{searchQuery}&quot;
            </p>
            <p style={{ marginTop: '8px', color: '#64748b' }}>
              Try searching for &quot;Italy&quot;, &quot;Kyoto&quot;, &quot;Bali&quot;, or select another category.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}

export default FeaturedDestinations;