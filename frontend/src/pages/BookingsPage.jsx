import { Link } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import './BookingsPage.css';

function BookingsPage({ bookings = [], onCancelBooking }) {
  const toast = useToast();
  return (
    <div className="bookings-page">
      <div className="bookings-container">
        
        {/* HEADER */}
        <div className="bookings-header">
          <div>
            <span className="bookings-eyebrow">EXPEDITION DOSSIERS</span>
            <h1 className="bookings-title">Confirmed Reservations</h1>
            <p className="bookings-subtitle">
              Manage your verified private enclaves, concierge dispatch schedules, and investment receipts.
            </p>
          </div>
          <Link to="/explore" className="new-booking-btn">
            + Book Another Enclave
          </Link>
        </div>

        {/* BOOKINGS LIST */}
        {bookings.length > 0 ? (
          <div className="bookings-list">
            {bookings.map((booking) => (
              <div key={booking.id} className="booking-card">
                
                {/* LEFT: THUMBNAIL */}
                <div className="booking-thumbnail-wrap">
                  <img src={booking.coverImage} alt={booking.destinationTitle} className="booking-thumbnail" />
                  <span className="booking-dossier-pill">{booking.id}</span>
                </div>

                {/* CENTER: DETAILS */}
                <div className="booking-info">
                  <div className="booking-info-top">
                    <span className="booking-status-badge">{booking.status}</span>
                    <span className="booking-created">Authorized on {booking.createdAt}</span>
                  </div>

                  <h3 className="booking-dest-title">{booking.destinationTitle}</h3>
                  <p className="booking-dest-loc">📍 {booking.destinationLocation}</p>

                  <div className="booking-specs-strip">
                    <div className="spec-pill">
                      <span>CHECK-IN</span>
                      <strong>{booking.checkIn}</strong>
                    </div>
                    <div className="spec-divider">→</div>
                    <div className="spec-pill">
                      <span>CHECK-OUT</span>
                      <strong>{booking.checkOut}</strong>
                    </div>
                    <div className="spec-pill">
                      <span>DURATION</span>
                      <strong>{booking.nights} {booking.nights === 1 ? 'Night' : 'Nights'}</strong>
                    </div>
                    <div className="spec-pill">
                      <span>TRAVELERS</span>
                      <strong>{booking.guests} Guests</strong>
                    </div>
                  </div>
                </div>

                {/* RIGHT: INVESTMENT & ACTIONS */}
                <div className="booking-action-box">
                  <div className="booking-total-display">
                    <span className="total-label">AUTHORIZED INVESTMENT</span>
                    <strong className="total-num">${booking.totalInvestment.toLocaleString()}</strong>
                    <span className="total-inclusive">All Taxes & Concierge Included</span>
                  </div>

                  <div className="booking-card-btns">
                    <button 
                      className="download-dossier-btn"
                      onClick={() => toast.success(`📄 Dossier receipt for ${booking.id} downloaded successfully.`)}
                    >
                      Receipt 📄
                    </button>
                    <button 
                      className="cancel-booking-btn"
                      onClick={() => onCancelBooking(booking.id)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="bookings-empty-card">
            <span className="empty-calendar-icon">📅</span>
            <h3>No Active Expeditions</h3>
            <p>
              You have no active or confirmed reservations. Explore our sovereign enclaves to book your next bespoke journey.
            </p>
            <Link to="/explore" className="browse-enclaves-btn">
              Browse Enclaves →
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}

export default BookingsPage;
