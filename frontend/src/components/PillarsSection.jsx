import './PillarsSection.css';

// 💡 CONCEPT: An array of 3 core pillars.
// We keep data clean so adding a 4th pillar later is super easy!
const PILLARS_DATA = [
  {
    id: 1,
    number: '01',
    icon: '🏛️',
    tag: 'SOVEREIGN SCALE',
    title: 'Global Estate Portfolio',
    description: 'Direct, audited access to over 120 privately held retreats, coastal havens, and heritage sanctuaries across 42 sovereign nations.',
    linkText: 'Explore Portfolio',
  },
  {
    id: 2,
    number: '02',
    icon: '🌿',
    tag: 'PRESERVATION FIRST',
    title: 'Sustainable Horizons',
    description: 'Every Voyara partner sanctuary operates under audited zero-waste and renewable energy standards, preserving delicate ecosystems.',
    linkText: 'Our Green Charter',
  },
  {
    id: 3,
    number: '03',
    icon: '⚡',
    tag: 'BESPOKE INTELLIGENCE',
    title: 'Precision Itineraries',
    description: 'Algorithmic curation matched with human concierge craft. Every day, transfer, and authentic cultural encounter tailored to your pace.',
    linkText: 'Discover AI Concierge',
  },
];

function PillarsSection() {
  return (
    <section className="pillars-section">
      <div className="pillars-container">

        {/* SECTION HEADER: Small uppercase label + Grand title */}
        <div className="pillars-header">
          <span className="pillars-eyebrow">THE VOYARA STANDARD</span>
          <h2 className="pillars-main-title">
            Architected for Discerning Travelers. Built on Trust.
          </h2>
          <p className="pillars-subtitle">
            We operate at the intersection of architectural luxury, verified environmental preservation, and seamless personal logistics.
          </p>
        </div>

        {/* THE 3-COLUMN PILLARS GRID */}
        <div className="pillars-grid">
          {PILLARS_DATA.map((pillar) => (
            <div key={pillar.id} className="pillar-card">
              
              {/* TOP ROW: Icon + Number Tag */}
              <div className="pillar-card-top">
                <span className="pillar-icon">{pillar.icon}</span>
                <span className="pillar-number">{pillar.number} /</span>
              </div>

              {/* TAG & TITLE */}
              <span className="pillar-tag">{pillar.tag}</span>
              <h3 className="pillar-title">{pillar.title}</h3>
              
              {/* DESCRIPTION */}
              <p className="pillar-desc">{pillar.description}</p>

              {/* SLIDING UNDERLINE LINK */}
              <a href="#explore" className="pillar-link">
                <span>{pillar.linkText}</span>
                <span className="pillar-arrow">→</span>
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default PillarsSection;