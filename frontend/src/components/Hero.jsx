import CounterNumber from './CounterNumber';
import './Hero.css';

function Hero({ searchQuery, setSearchQuery }) {
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const section = document.querySelector('.featured-section');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-prestige">
      <div className="hero-backdrop-gradient"></div>

      <div className="hero-prestige-container">
        
        {/* LIVE ENTERPRISE TICKER */}
        <div className="prestige-ticker">
          <span className="live-dot"></span>
          <span className="ticker-text">GLOBAL EXPEDITIONS • 2026 CURATION ACTIVE</span>
        </div>

        {/* GRAND HEADLINE */}
        <h1 className="prestige-title">
          Architecting <span className="title-gradient">Extraordinary</span> Journeys.<br />
          Empowering Global Discoveries.
        </h1>

        {/* MISSION SUBTITLE */}
        <p className="prestige-subtitle">
          Voyara curates sovereign retreats, private cultural enclaves, and sustainable expeditions across 120+ territories for visionary travelers.
        </p>

        {/* LUXURY SEARCH CONSOLE */}
        <form className="prestige-search-console" onSubmit={handleSearchSubmit}>
          <div className="console-field">
            <span className="console-icon">📍</span>
            <div className="console-input-wrap">
              <label htmlFor="search-destination">TERRITORY / DESTINATION</label>
              <input 
                id="search-destination"
                type="text" 
                placeholder="Where would you journey? (e.g., Amalfi, Kyoto...)" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {searchQuery && (
              <button 
                type="button" 
                className="console-clear-btn"
                onClick={() => setSearchQuery('')}
                title="Clear"
              >
                ✕
              </button>
            )}
          </div>

          <div className="console-divider"></div>

          <div className="console-field">
            <span className="console-icon">📅</span>
            <div className="console-input-wrap">
              <label htmlFor="search-season">TIMEFRAME</label>
              <input 
                id="search-season"
                type="text" 
                placeholder="Autumn / Winter 2026" 
                readOnly
              />
            </div>
          </div>

          <div className="console-divider"></div>

          <div className="console-field">
            <span className="console-icon">🏰</span>
            <div className="console-input-wrap">
              <label htmlFor="search-tier">ENCLAVE TIER</label>
              <input 
                id="search-tier"
                type="text" 
                placeholder="Private Villa / Sovereign" 
                readOnly
              />
            </div>
          </div>

          <button type="submit" className="console-submit-btn">
            <span>Explore Portfolio</span>
            <span className="btn-arrow">→</span>
          </button>
        </form>

        {/* ANIMATED 4-COLUMN METRICS BAR */}
        <div className="prestige-metrics-bar">
          <div className="metric-box">
            <span className="metric-value">
              <CounterNumber end={120} suffix="+" duration={1800} />
            </span>
            <span className="metric-label">GLOBAL ENCLAVES</span>
            <span className="metric-sub">Across 42 Sovereign Nations</span>
          </div>

          <div className="metric-box">
            <span className="metric-value">
              <CounterNumber end={4.8} prefix="$" suffix="B+" decimals={1} duration={2000} />
            </span>
            <span className="metric-label">EXPEDITION ASSETS</span>
            <span className="metric-sub">Managed & Protected</span>
          </div>

          <div className="metric-box">
            <span className="metric-value">
              <CounterNumber end={99.8} suffix="%" decimals={1} duration={1900} />
            </span>
            <span className="metric-label">VERIFIED SATISFACTION</span>
            <span className="metric-sub">Audited Guest Experiences</span>
          </div>

          <div className="metric-box">
            <span className="metric-value">
              <CounterNumber end={500} suffix="K+" duration={2200} />
            </span>
            <span className="metric-label">GLOBAL PIONEERS</span>
            <span className="metric-sub">Traveling with Voyara</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;