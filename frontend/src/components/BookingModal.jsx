import { useState } from 'react';
import './BookingModal.css';

function BookingModal({ destination, onClose, onConfirmBooking, currentUser = null }) {
  // Dates state (defaults to tomorrow and 3 days later)
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const fourDaysLater = new Date(Date.now() + 86400000 * 4).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(tomorrow);
  const [checkOut, setCheckOut] = useState(fourDaysLater);
  const [guests, setGuests] = useState(2);
  const [guestName, setGuestName] = useState(currentUser?.fullName || 'Alex Harrison');
  const [guestEmail, setGuestEmail] = useState(currentUser?.email || 'alex.harrison@voyara.com');

  // 💡 Calculate number of nights
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  const diffTime = checkOutDate - checkInDate;
  const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  const isDateValid = diffTime > 0;

  // 💡 Itemized Price Calculations
  const baseRate = destination.price * nights;
  const conciergeFee = Math.round(baseRate * 0.1); // 10% fee
  const ecoTax = 45; // Fixed environmental charter tax
  const totalInvestment = baseRate + conciergeFee + ecoTax;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isDateValid) return;

    // Create the booking dossier object
    const newBooking = {
      id: `VY-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      destinationTitle: destination.title,
      destinationLocation: destination.location,
      coverImage: destination.image,
      category: destination.category,
      checkIn,
      checkOut,
      nights,
      guests,
      guestName,
      guestEmail,
      totalInvestment,
      status: 'CONFIRMED',
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };

    onConfirmBooking(newBooking);
  };

  return (
    <div className="booking-backdrop" onClick={onClose}>
      <div className="booking-modal-window" onClick={(e) => e.stopPropagation()}>
        
        {/* CLOSE BUTTON */}
        <button className="booking-close-btn" onClick={onClose} title="Cancel">
          ✕
        </button>

        {/* HEADER */}
        <div className="booking-header">
          <span className="booking-eyebrow">RESERVATION DOSSIER</span>
          <h2 className="booking-title">{destination.title}</h2>
          <p className="booking-location">📍 {destination.location}</p>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          {/* DATES GRID */}
          <div className="booking-dates-grid">
            <div className="booking-field">
              <label>CHECK-IN DATE</label>
              <input 
                type="date" 
                value={checkIn} 
                min={tomorrow}
                onChange={(e) => setCheckIn(e.target.value)} 
                required 
              />
            </div>

            <div className="booking-field">
              <label>CHECK-OUT DATE</label>
              <input 
                type="date" 
                value={checkOut} 
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)} 
                required 
              />
            </div>
          </div>

          {!isDateValid && (
            <div className="date-error-warning">
              ⚠️ Check-out date must be after check-in date.
            </div>
          )}

          {/* GUESTS & CONTACT */}
          <div className="booking-dates-grid">
            <div className="booking-field">
              <label>EXPEDITION TRAVELERS</label>
              <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                <option value={1}>1 Traveler (Private Solo)</option>
                <option value={2}>2 Travelers (Couple)</option>
                <option value={4}>4 Travelers (Family / Entourage)</option>
                <option value={6}>6 Travelers (Full Enclave Buyout)</option>
              </select>
            </div>

            <div className="booking-field">
              <label>PRIMARY CONTACT NAME</label>
              <input 
                type="text" 
                value={guestName} 
                onChange={(e) => setGuestName(e.target.value)} 
                required 
              />
            </div>
          </div>

          <div className="booking-field" style={{ marginBottom: '24px' }}>
            <label>CONCIERGE DISPATCH EMAIL</label>
            <input 
              type="email" 
              value={guestEmail} 
              onChange={(e) => setGuestEmail(e.target.value)} 
              required 
            />
          </div>

          {/* ITEMIZED PRICING SUMMARY (RECEIPT) */}
          <div className="booking-receipt-box">
            <div className="receipt-row">
              <span>${destination.price} × {nights} {nights === 1 ? 'night' : 'nights'}</span>
              <strong>${baseRate.toLocaleString()}</strong>
            </div>

            <div className="receipt-row">
              <span>Dedicated Concierge & Audit (10%)</span>
              <strong>${conciergeFee.toLocaleString()}</strong>
            </div>

            <div className="receipt-row">
              <span>Zero-Carbon Eco-Preservation Levy</span>
              <strong>${ecoTax}</strong>
            </div>

            <div className="receipt-divider"></div>

            <div className="receipt-row total-row">
              <span>TOTAL INVESTMENT</span>
              <span className="total-figure">${totalInvestment.toLocaleString()}</span>
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <button 
            type="submit" 
            className="booking-authorize-btn" 
            disabled={!isDateValid}
          >
            <span>Authorize Reservation Dossier</span>
            <span className="auth-arrow">→</span>
          </button>
        </form>

      </div>
    </div>
  );
}

export default BookingModal;
