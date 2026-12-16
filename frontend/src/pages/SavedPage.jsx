import { Link } from 'react-router-dom';
import { FEATURED_DESTINATIONS } from '../data/destinations';
import DestinationCard from '../components/DestinationCard';
import './SavedPage.css';

function SavedPage({ favorites = [], onToggleFavorite, onSelectDestination }) {
  // 💡 Filter our destinations array to ONLY include items where favorites has their id!
  const savedDestinations = FEATURED_DESTINATIONS.filter((dest) =>
    favorites.includes(dest.id)
  );

  return (
    <div className="saved-page">
      <div className="saved-container">
        
        {/* HEADER */}
        <div className="saved-header">
          <span className="saved-eyebrow">SAVED COLLECTIONS</span>
          <h1 className="saved-title">Your Curated Enclaves</h1>
          <p className="saved-subtitle">
            You have saved <strong>{savedDestinations.length}</strong> {savedDestinations.length === 1 ? 'enclave' : 'enclaves'} for your future expeditions.
          </p>
        </div>

        {/* SAVED CARDS GRID */}
        {savedDestinations.length > 0 ? (
          <div className="saved-grid">
            {savedDestinations.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                isFavorite={true}
                onToggleFavorite={() => onToggleFavorite(destination.id)}
                onSelect={() => onSelectDestination(destination)}
              />
            ))}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="saved-empty-card">
            <span className="empty-heart-icon">🤍</span>
            <h3>No Enclaves Saved Yet</h3>
            <p>
              Explore our handpicked collection of sovereign retreats and click the heart icon to save them to your personal dossier.
            </p>
            <Link to="/explore" className="saved-explore-btn">
              Explore Destinations →
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}

export default SavedPage;
