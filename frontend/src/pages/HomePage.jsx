import Hero from '../components/Hero';
import WhisperReveal from '../components/WhisperReveal';
import PillarsSection from '../components/PillarsSection';
import ParallaxBanner from '../components/ParallaxBanner';
import FlagshipShowcase from '../components/FlagshipShowcase';
import GallerySection from '../components/GallerySection';
import FeaturedDestinations from '../components/FeaturedDestinations';

function HomePage({ searchQuery, setSearchQuery, favorites, onToggleFavorite, onSelectDestination }) {
  return (
    <>
      {/* 1. HERO BANNER WITH ROLLING NUMBERS */}
      <Hero 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
      />
      
      {/* 2. THE 3 ENTERPRISE PILLARS */}
      <WhisperReveal>
        <PillarsSection />
      </WhisperReveal>

      {/* 3. HARDWARE PARALLAX WINDOW */}
      <ParallaxBanner />

      {/* 4. ASYMMETRIC FLAGSHIP SPOTLIGHT */}
      <WhisperReveal>
        <FlagshipShowcase />
      </WhisperReveal>

      {/* 5. CINEMATIC MOSAIC GALLERY */}
      <WhisperReveal>
        <GallerySection />
      </WhisperReveal>

      {/* 6. INTERACTIVE DESTINATIONS DIRECTORY */}
      <WhisperReveal>
        <FeaturedDestinations 
          searchQuery={searchQuery}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          onSelectDestination={onSelectDestination}
        />
      </WhisperReveal>
    </>
  );
}

export default HomePage;
