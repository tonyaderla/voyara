import { useEffect } from 'react';
import './DestinationModal.css';

// 💡 CONCEPT: Receives 'onStartBooking' to open the reservation console
function DestinationModal({ destination, onClose, isFavorite, onToggleFavorite, onStartBooking }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!destination) return null;

  const { title, location, category, price, rating, reviewsCount, image, tag } = destination;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        
        {/* CLOSE BUTTON */}
        <button className="modal-close-btn" onClick={onClose} title="Close (Esc)">
          ✕
        </button>

        {/* TOP CINEMATIC IMAGE BANNER */}
        <div className="modal-image-wrap">
          <img src={image} alt={title} className="modal-image" />
          <div className="modal-image-overlay"></div>
          {tag && <span className="modal-badge">{tag}</span>}
          <span className="modal-category-tag">{category} ENCLAVE</span>
        </div>

        {/* MODAL BODY CONTENT */}
        <div className="modal-content">
          <div className="modal-header-row">
            <div>
              <h2 className="modal-title">{title}</h2>
              <p className="modal-location">📍 {location}</p>
            </div>
            <div className="modal-rating-box">
              <span className="modal-star">★</span>
              <strong>{rating}</strong>
              <small>({reviewsCount} reviews)</small>
            </div>
          </div>

          <p className="modal-description">
            Experience complete architectural serenity in this handpicked {category.toLowerCase()} sanctuary. 
            Enjoy private curated excursions, zero-emission luxury transport, and 24/7 dedicated local concierge craft.
          </p>

          {/* AMENITIES PILLS */}
          <div className="modal-amenities">
            <span className="amenity-pill">🌿 Eco-Certified</span>
            <span className="amenity-pill">📶 High-Speed Starlink</span>
            <span className="amenity-pill">🏊 Private Infinity Pool</span>
            <span className="amenity-pill">🍷 Estate Sommelier</span>
          </div>

          {/* FOOTER ACTION BAR */}
          <div className="modal-footer">
            <div className="modal-price">
              <strong>${price}</strong> <span>/ night</span>
            </div>

            <div className="modal-actions">
              <button 
                className={`modal-fav-btn ${isFavorite ? 'active' : ''}`}
                onClick={onToggleFavorite}
                title="Save"
              >
                ♥ {isFavorite ? 'Saved' : 'Save'}
              </button>

              {/* 💡 OPENS BOOKING MODAL */}
              <button 
                className="modal-book-btn" 
                onClick={() => onStartBooking(destination)}
              >
                Reserve Enclave →
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default DestinationModal;