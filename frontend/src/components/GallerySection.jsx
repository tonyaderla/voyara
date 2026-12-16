import { useState, useEffect } from 'react';
import './GallerySection.css';

const GALLERY_CATEGORIES = ['All', 'Coastal', 'Alpine', 'Cultural', 'Desert'];

const GALLERY_PHOTOS = [
  {
    id: 1,
    title: 'Amalfi Coast Terraces',
    location: 'Positano, Italy',
    category: 'Coastal',
    tag: 'COASTAL ARCHIVE',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
    description: 'Pastel cliffside villas cascading into the azure Tyrrhenian Sea, bathed in warm Mediterranean sunset glow.',
    span: 'tall', // 2 rows
  },
  {
    id: 2,
    title: 'Arashiyama Bamboo Grove',
    location: 'Kyoto, Japan',
    category: 'Cultural',
    tag: 'ANCIENT HERITAGE',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    description: 'Towering emerald bamboo stalks filtering dappled dawn light along a sacred stone meditative corridor.',
    span: 'standard',
  },
  {
    id: 3,
    title: 'Matterhorn Glacier Monolith',
    location: 'Zermatt, Switzerland',
    category: 'Alpine',
    tag: 'ALPINE PEAK',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
    description: 'Pristine high-altitude granite peak piercing morning cloud inversions above Zermatt valley.',
    span: 'standard',
  },
  {
    id: 4,
    title: 'Ubud River Valley Sanctuary',
    location: 'Bali, Indonesia',
    category: 'Cultural',
    tag: 'ECO CANOPY',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    description: 'Architectural teak pavilion suspended high above the Ayung River canyon amidst ancient moss-covered rainforest.',
    span: 'wide', // 2 columns
  },
  {
    id: 5,
    title: 'Oia Volcanic Caldera',
    location: 'Santorini, Greece',
    category: 'Coastal',
    tag: 'AEGEAN HORIZON',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
    description: 'Iconic whitewashed Cycladic structures clinging to volcanic cliffs over the deep indigo Aegean sea.',
    span: 'wide', // 2 columns
  },
  {
    id: 6,
    title: 'Erg Chebbi Starlit Amber Dunes',
    location: 'Merzouga, Morocco',
    category: 'Desert',
    tag: 'DESERT PAVILION',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
    description: 'Wind-sculpted golden crests stretching into the horizon beneath pristine unpolluted dark skies.',
    span: 'standard',
  },
  {
    id: 7,
    title: 'Fjord Panoramic Overlook',
    location: 'Geiranger, Norway',
    category: 'Alpine',
    tag: 'NORDIC MAJESTY',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    description: 'Glacial fjord waters winding through sheer emerald vertical cliffs kissed by waterfalls.',
    span: 'standard',
  },
  {
    id: 8,
    title: 'Villa Balbianello Promenade',
    location: 'Lake Como, Italy',
    category: 'Coastal',
    tag: 'ITALIAN RENAISSANCE',
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80',
    description: 'Manicured terraced gardens with centuries-old holm oaks overlooking calm sapphire lake waters.',
    span: 'tall', // 2 rows
  },
];

function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePhoto, setActivePhoto] = useState(null); // Lightbox state

  const filteredPhotos = GALLERY_PHOTOS.filter(
    (photo) => selectedCategory === 'All' || photo.category === selectedCategory
  );

  // Close lightbox on Escape key & manage arrow navigation
  useEffect(() => {
    if (!activePhoto) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActivePhoto(null);
      if (e.key === 'ArrowRight') handleNextPhoto();
      if (e.key === 'ArrowLeft') handlePrevPhoto();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [activePhoto]);

  const handleNextPhoto = () => {
    const currentIndex = filteredPhotos.findIndex((p) => p.id === activePhoto.id);
    const nextIndex = (currentIndex + 1) % filteredPhotos.length;
    setActivePhoto(filteredPhotos[nextIndex]);
  };

  const handlePrevPhoto = () => {
    const currentIndex = filteredPhotos.findIndex((p) => p.id === activePhoto.id);
    const prevIndex = (currentIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setActivePhoto(filteredPhotos[prevIndex]);
  };

  return (
    <section className="gallery-section">
      <div className="gallery-container">
        
        {/* HEADER */}
        <div className="gallery-header">
          <span className="gallery-eyebrow">VISUAL ARCHIVES • 2026</span>
          <h2 className="gallery-title">Moments Captured Across Sovereign Lands</h2>
          <p className="gallery-subtitle">
            An audited photographic monograph of remote sanctuaries, private cliffside enclaves, and ancient heritage estates.
          </p>

          {/* CATEGORY FILTER PILLS */}
          <div className="gallery-filter-bar">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`gallery-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* MOSAIC CSS GRID WITH PLEASANT HOVER PHYSICS */}
        <div className="gallery-grid">
          {filteredPhotos.map((item) => (
            <div 
              key={item.id} 
              className={`gallery-item ${item.span}`}
              onClick={() => setActivePhoto(item)}
            >
              <div className="gallery-img-wrapper">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="gallery-img" 
                  loading="lazy" 
                />
              </div>

              {/* FLOATING GLASSMORPHIC BADGE */}
              <div className="gallery-glass-card">
                <div className="gallery-card-top">
                  <span className="gallery-tag">{item.tag}</span>
                  <span className="gallery-zoom-icon">↗</span>
                </div>
                <h4 className="gallery-caption">{item.title}</h4>
                <p className="gallery-loc">📍 {item.location}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* 💡 ARCHITECTURAL FULLSCREEN CINEMATIC LIGHTBOX */}
      {activePhoto && (
        <div className="gallery-lightbox-backdrop" onClick={() => setActivePhoto(null)}>
          <div className="gallery-lightbox-modal" onClick={(e) => e.stopPropagation()}>
            
            {/* CLOSE BUTTON */}
            <button 
              className="lightbox-close-btn" 
              onClick={() => setActivePhoto(null)}
              title="Close (Esc)"
            >
              ✕
            </button>

            {/* PREV / NEXT ARROWS */}
            <button 
              className="lightbox-nav-btn prev-btn" 
              onClick={handlePrevPhoto}
              title="Previous Photo (←)"
            >
              ‹
            </button>
            <button 
              className="lightbox-nav-btn next-btn" 
              onClick={handleNextPhoto}
              title="Next Photo (→)"
            >
              ›
            </button>

            {/* LIGHTBOX MEDIA VIEW */}
            <div className="lightbox-media-wrap">
              <img src={activePhoto.image} alt={activePhoto.title} className="lightbox-image" />
            </div>

            {/* LIGHTBOX CAPTION DRAWER */}
            <div className="lightbox-drawer">
              <div className="lightbox-drawer-header">
                <div>
                  <span className="lightbox-eyebrow">{activePhoto.tag}</span>
                  <h3 className="lightbox-title">{activePhoto.title}</h3>
                  <p className="lightbox-loc">📍 {activePhoto.location}</p>
                </div>
                <div className="lightbox-counter">
                  Photo {filteredPhotos.findIndex((p) => p.id === activePhoto.id) + 1} of {filteredPhotos.length}
                </div>
              </div>
              <p className="lightbox-desc">{activePhoto.description}</p>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}

export default GallerySection;