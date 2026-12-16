import './FlagshipShowcase.css';

function FlagshipShowcase() {
  return (
    <section className="flagship-section">
      <div className="flagship-container">

        {/* SECTION EYEBROW */}
        <div className="flagship-header">
          <span className="flagship-eyebrow">THE 2026 FLAGSHIP ENCLAVE</span>
          <h2 className="flagship-section-title">Curated Architectural Focus</h2>
        </div>

        {/* THE ASYMMETRIC 2-COLUMN SHOWCASE */}
        <div className="flagship-card">

          {/* LEFT COLUMN: CINEMATIC VISUAL */}
          <div className="flagship-visual">
            <img 
              src="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1600&q=85" 
              alt="Amalfi Haven Estate" 
              className="flagship-image"
            />
            <div className="flagship-overlay-gradient"></div>

            {/* TOP-LEFT: GEOGRAPHIC COORDINATES BADGE */}
            <div className="flagship-coords-badge">
              <span className="coords-icon">📍</span>
              <span>LAT 40.63° N • LON 14.60° E</span>
            </div>

            {/* BOTTOM-LEFT: CLIMATE / AMBIENCE PILL */}
            <div className="flagship-weather-badge">
              <span className="weather-icon">☀️</span>
              <span>24°C • MILD MEDITERRANEAN BREEZE</span>
            </div>
          </div>

          {/* RIGHT COLUMN: STORY, AMENITIES, & CONCIERGE CTA */}
          <div className="flagship-details">
            
            <div className="details-tier">
              <span className="tier-badge">SOVEREIGN RESIDENCE</span>
              <span className="tier-rating">★ 4.99 • VERIFIED AUDIT</span>
            </div>

            <h3 className="flagship-estate-title">Villa San Giacomo</h3>
            <p className="flagship-estate-location">Positano, Amalfi Coast • Italy</p>

            <p className="flagship-story">
              Perched 300 meters above the Tyrrhenian Sea, this 18th-century cliffside sanctuary blends frescoed historic architecture with zero-emission geothermal luxury and a private deep-water mooring dock.
            </p>

            {/* LUXURY SPECIFICATION BULLETS */}
            <div className="flagship-specs-list">
              <div className="spec-item">
                <span className="spec-check">✓</span>
                <div>
                  <strong>Private Cliffside Heliport</strong>
                  <p>Direct 15-minute transfer from Naples International</p>
                </div>
              </div>

              <div className="spec-item">
                <span className="spec-check">✓</span>
                <div>
                  <strong>100% Geothermal & Solar Powered</strong>
                  <p>Certified Carbon-Negative Luxury Escapade</p>
                </div>
              </div>

              <div className="spec-item">
                <span className="spec-check">✓</span>
                <div>
                  <strong>Michelin-Trained Dedicated Sommelier</strong>
                  <p>Estate wine cellar dating back to 1740</p>
                </div>
              </div>
            </div>

            {/* PRICING & RESERVE CONSOLE */}
            <div className="flagship-cta-bar">
              <div className="flagship-pricing">
                <span className="price-tag">$1,450</span>
                <span className="price-period">/ night • all inclusive</span>
              </div>
              <button className="flagship-reserve-btn">
                <span>Request Reservation</span>
                <span className="reserve-arrow">→</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default FlagshipShowcase;