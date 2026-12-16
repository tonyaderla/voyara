import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import TripsPage from './pages/TripsPage'; // 💡 Itinerary Planner
import SavedPage from './pages/SavedPage';
import BookingsPage from './pages/BookingsPage'; // 💡 Confirmed Expeditions
import DestinationModal from './components/DestinationModal';
import BookingModal from './components/BookingModal'; // 💡 Reservation Console
import AuthModal from './components/AuthModal'; // 💡 Sovereign Passport Auth
import Footer from './components/Footer';
import { getBookings, createBooking, deleteBooking } from './services/api';
import { useToast } from './context/ToastContext';

function App() {
  const navigate = useNavigate();
  const toast = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState([1, 4]);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [bookingDestination, setBookingDestination] = useState(null);

  // 💡 AUTHENTICATION STATE (persisted across browser refreshes via localStorage)
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('voyara_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('signin');

  const handleOpenAuth = (mode = 'signin') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleLoginSuccess = (userProfile) => {
    setCurrentUser(userProfile);
    localStorage.setItem('voyara_user', JSON.stringify(userProfile));
    toast.success(`✨ Welcome to Voyara, ${userProfile.fullName}!`);
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    localStorage.removeItem('voyara_user');
    toast.info('You have safely signed out of your sovereign passport.');
  };

  // Confirmed reservations state (seeds with sample, updates from MySQL)
  const [bookings, setBookings] = useState([
    {
      id: 'VY-2026-8812',
      destinationTitle: 'Santorini Cliffside Haven',
      destinationLocation: 'Santorini, Greece',
      coverImage: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
      category: 'ISLAND',
      checkIn: '2026-11-12',
      checkOut: '2026-11-16',
      nights: 4,
      guests: 2,
      guestName: 'Alex Harrison',
      guestEmail: 'alex.harrison@voyara.com',
      totalInvestment: 2025,
      status: 'CONFIRMED',
      createdAt: 'Oct 15, 2026',
    }
  ]);

  // 💡 LIVE FETCH: Load verified booking dossiers from Spring Boot + MySQL on load
  useEffect(() => {
    async function loadInitialBookings() {
      const liveBookings = await getBookings();
      if (liveBookings && liveBookings.length > 0) {
        setBookings(liveBookings);
      }
    }
    loadInitialBookings();
  }, []);

  const handleToggleFavorite = (id) => {
    setFavorites((prevFavorites) => {
      const isAlreadyFav = prevFavorites.includes(id);
      if (isAlreadyFav) {
        toast.info('Removed from saved enclaves.');
        return prevFavorites.filter((favId) => favId !== id);
      } else {
        toast.success('♥ Added to your saved enclaves collection.');
        return [...prevFavorites, id];
      }
    });
  };

  // 💡 Step 1: User clicks "Reserve Enclave" in quick-view modal
  const handleStartBooking = (destination) => {
    setSelectedDestination(null); // Close quick-view
    setBookingDestination(destination); // Open reservation modal
  };

  // 💡 Step 2: User completes booking modal form and submits (PERSISTS TO MYSQL)
  const handleConfirmBooking = async (newBooking) => {
    // Save to Spring Boot API
    const savedBooking = await createBooking(newBooking);
    setBookings((prev) => [savedBooking, ...prev]);
    setBookingDestination(null); // Close booking modal
    toast.success(`🎉 Reservation dossier ${savedBooking.id} authorized & saved to MySQL!`, 4500);
    navigate('/bookings'); // Redirect directly to confirmed reservations page!
  };

  // 💡 Step 3: User cancels a booking from the My Bookings page (DELETES FROM MYSQL)
  const handleCancelBooking = async (bookingId) => {
    const bookingToDelete = bookings.find((b) => b.id === bookingId);
    const targetId = bookingToDelete?.numericId || bookingId;
    await deleteBooking(targetId);
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    toast.warning(`Reservation dossier ${bookingId} cancelled.`);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar 
        favoritesCount={favorites.length} 
        currentUser={currentUser}
        onOpenAuth={handleOpenAuth}
        onSignOut={handleSignOut}
      />

      <main style={{ flex: 1 }}>
        <Routes>
          {/* 1. HOME ROUTE */}
          <Route 
            path="/" 
            element={
              <HomePage 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onSelectDestination={(dest) => setSelectedDestination(dest)}
              />
            } 
          />

          {/* 2. EXPLORE DIRECTORY ROUTE */}
          <Route 
            path="/explore" 
            element={
              <ExplorePage 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onSelectDestination={(dest) => setSelectedDestination(dest)}
              />
            } 
          />

          {/* 3. ITINERARY PLANNER ROUTE */}
          <Route 
            path="/trips" 
            element={<TripsPage />} 
          />

          {/* 4. DEDICATED SAVED FAVORITES ROUTE */}
          <Route 
            path="/saved" 
            element={
              <SavedPage 
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onSelectDestination={(dest) => setSelectedDestination(dest)}
              />
            } 
          />

          {/* 5. CONFIRMED EXPEDITION DOSSIERS ROUTE */}
          <Route 
            path="/bookings" 
            element={
              <BookingsPage 
                bookings={bookings} 
                onCancelBooking={handleCancelBooking} 
              />
            } 
          />
        </Routes>
      </main>

      <Footer />

      {/* QUICK VIEW PREVIEW MODAL */}
      {selectedDestination && (
        <DestinationModal 
          destination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
          isFavorite={favorites.includes(selectedDestination.id)}
          onToggleFavorite={() => handleToggleFavorite(selectedDestination.id)}
          onStartBooking={handleStartBooking}
        />
      )}

      {/* DEDICATED RESERVATION CONSOLE MODAL */}
      {bookingDestination && (
        <BookingModal 
          destination={bookingDestination}
          onClose={() => setBookingDestination(null)}
          onConfirmBooking={handleConfirmBooking}
          currentUser={currentUser}
        />
      )}

      {/* 💡 SOVEREIGN PASSPORT AUTHENTICATION MODAL */}
      <AuthModal 
        isOpen={authModalOpen}
        initialMode={authModalMode}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}

export default App;