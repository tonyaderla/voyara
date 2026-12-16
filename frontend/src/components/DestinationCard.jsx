import './DestinationCard.css';

// 💡 CONCEPT: Receive 'onSelect' function
function DestinationCard({ destination, isFavorite = false, onToggleFavorite, onSelect }) {
  const { title, location, price, rating, reviewsCount, image, tag, category } = destination;

  return (
    <article className="dest-card">
      <div className="dest-card-image-wrap">
        <img src={image} alt={title} className="dest-card-image" loading="lazy" />
        {tag && <span className="dest-card-badge">{tag}</span>}
        
        <button 
          className={`dest-card-fav-btn ${isFavorite ? 'active' : ''}`}
          onClick={onToggleFavorite}
          title={isFavorite ? 'Remove from favorites' : 'Save to favorites'} 
          aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
        >
          ♥
        </button>
      </div>

      <div className="dest-card-content">
        <div className="dest-card-meta">
          <span className="dest-card-category">{category}</span>
          <span className="dest-card-rating">
            ★ {rating} <small>({reviewsCount})</small>
          </span>
        </div>

        <h3 className="dest-card-title">{title}</h3>
        <p className="dest-card-location">📍 {location}</p>

        <div className="dest-card-footer">
          <div className="dest-card-price">
            <strong>${price}</strong> <span>/ night</span>
          </div>
          {/* 💡 When clicked, triggers the modal for this destination! */}
          <button className="dest-card-view-btn" onClick={onSelect}>
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;