/**
 * ====================================================================
 * VOYARA API SERVICE LAYER (src/services/api.js)
 * ====================================================================
 * 💡 CONCEPT: Centralized API abstraction layer.
 * All HTTP requests to the Spring Boot REST backend (port 8080)
 * pass through these functions. If the API URL ever changes,
 * we only update it here once!
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';
/**
 * 1. Fetch all destinations from MySQL database
 * @param {string} category Optional category filter ('COASTAL', 'ALPINE', etc.)
 * @param {string} search Optional search query
 */
export async function getDestinations(category = '', search = '') {
  try {
    const params = new URLSearchParams();
    if (category && category !== 'ALL') params.append('category', category);
    if (search && search.trim()) params.append('search', search.trim());

    const url = `${API_BASE_URL}/destinations${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    // Normalize backend fields (e.g. pricePerNight -> price, imageUrl -> image)
    return data.map((dest) => ({
      ...dest,
      price: dest.pricePerNight ?? dest.price,
      image: dest.imageUrl ?? dest.image,
    }));
  } catch (error) {
    console.warn('⚠️ Backend not reachable or failed. Falling back to local data.', error);
    return null; // Return null so callers can gracefully fallback
  }
}

/**
 * 2. Fetch all confirmed booking dossiers from MySQL database
 */
export async function getBookings() {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();

    // Normalize field names if needed
    return data.map((b) => ({
      ...b,
      id: b.dossierCode || b.id, // Display the prestigious dossier code (e.g. VY-2026-8812)
      numericId: b.id,           // Keep the database primary key for DELETE operations
    }));
  } catch (error) {
    console.warn('⚠️ Could not fetch bookings from backend. Using local state.', error);
    return null;
  }
}

/**
 * 3. Authorize and save a new booking dossier into MySQL database (POST)
 * @param {Object} bookingData The reservation payload
 */
export async function createBooking(bookingData) {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        dossierCode: bookingData.id,
        destinationTitle: bookingData.destinationTitle,
        destinationLocation: bookingData.destinationLocation,
        coverImage: bookingData.coverImage,
        category: bookingData.category,
        checkIn: bookingData.checkIn,
        checkOut: bookingData.checkOut,
        nights: bookingData.nights,
        guests: bookingData.guests,
        guestName: bookingData.guestName,
        guestEmail: bookingData.guestEmail,
        totalInvestment: bookingData.totalInvestment,
        status: 'CONFIRMED',
      }),
    });

    if (!response.ok) {
      throw new Error(`Failed to create booking. Status: ${response.status}`);
    }

    const saved = await response.json();
    return {
      ...saved,
      id: saved.dossierCode || saved.id,
      numericId: saved.id,
    };
  } catch (error) {
    console.warn('⚠️ Backend save failed. Persisting locally in React memory.', error);
    return bookingData;
  }
}

/**
 * 4. Cancel / remove a booking from MySQL database (DELETE)
 * @param {number|string} id The database ID or dossier code
 */
export async function deleteBooking(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
      method: 'DELETE',
    });
    return response.ok;
  } catch (error) {
    console.warn('⚠️ Could not delete booking from backend.', error);
    return false;
  }
}
