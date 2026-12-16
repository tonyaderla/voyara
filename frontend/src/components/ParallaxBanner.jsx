import './ParallaxBanner.css';

function ParallaxBanner() {
  return (
    <section className="parallax-window-section">
      <div className="parallax-window-overlay"></div>
      
      <div className="parallax-window-content">
        <span className="parallax-eyebrow">THE PHILOSOPHY OF MOVEMENT</span>
        <blockquote className="parallax-quote">
          &ldquo;True luxury is not merely where you arrive,<br />
          but how deeply the landscape transforms you.&rdquo;
        </blockquote>
        <div className="parallax-author">
          <strong>VOYARA ARCHITECTURAL EXPEDITIONS</strong>
          <span>ESTABLISHED MMXXVI • GLOBAL FOOTPRINT</span>
        </div>
      </div>
    </section>
  );
}

export default ParallaxBanner;