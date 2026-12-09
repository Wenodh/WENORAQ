const capabilities = [
  { number: "01", icon: "⌂", title: "Property & bed management", description: "Organise businesses, brands, properties, buildings, rooms and bed availability." },
  { number: "02", icon: "◎", title: "Resident lifecycle", description: "Keep enquiries, bookings, check-ins, transfers and check-outs connected." },
  { number: "03", icon: "₹", title: "Rent & finance operations", description: "Track charges, deposits, invoices, receipts, expenses and payment follow-ups." },
  { number: "04", icon: "✳", title: "Food & daily services", description: "Coordinate mess menus, meal preferences, housekeeping and resident services." },
  { number: "05", icon: "⌁", title: "Maintenance & facilities", description: "Bring complaints, work orders, assets, inspections and service history together." },
  { number: "06", icon: "文", title: "People & communication", description: "Support staff, visitors, announcements and a more connected resident experience." }
];

const journey = [
  ["01", "Enquire", "Capture an enquiry and understand the resident’s needs."],
  ["02", "Book", "Match a person to the right property, room and bed."],
  ["03", "Check in", "Keep identity, agreement and move-in details organised."],
  ["04", "Manage the stay", "Coordinate payments, services, requests and communication."],
  ["05", "Check out", "Close the stay while preserving the right history."]
];

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#" aria-label="WENORAQ home"><span className="brand-mark">W</span><span>WENORAQ</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#platform">Platform</a><a href="#journey">Resident journey</a><a href="#businesses">Who it’s for</a>
        </nav>
        <a className="header-cta" href="https://github.com/Wenodh/WENORAQ" target="_blank" rel="noreferrer">Explore the project <span>↗</span></a>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu"><span></span><span></span></summary>
          <nav aria-label="Mobile navigation">
            <a href="#platform">Platform</a><a href="#journey">Resident journey</a><a href="#businesses">Who it’s for</a>
            <a href="https://github.com/Wenodh/WENORAQ" target="_blank" rel="noreferrer">GitHub ↗</a>
          </nav>
        </details>
      </header>

      <section className="hero" id="main-content">
        <div className="hero-grid" aria-hidden="true"></div>
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"></span> THE ACCOMMODATION OPERATING SYSTEM</div>
          <h1>Run your spaces.<br /><em>Elevate every stay.</em></h1>
          <p className="hero-description">A connected way to manage properties, residents and everyday operations — thoughtfully designed for PGs, hostels and co-living businesses.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#platform">Discover WENORAQ <span>↓</span></a>
            <a className="button button-quiet" href="https://github.com/Wenodh/WENORAQ" target="_blank" rel="noreferrer">View on GitHub <span>↗</span></a>
          </div>
          <div className="hero-meta"><span>PROPERTY OPERATIONS</span><i></i><span>RESIDENT EXPERIENCE</span><i></i><span>ONE CONNECTED PLATFORM</span></div>
        </div>

        <div className="product-visual" aria-label="Illustrative WENORAQ property dashboard preview">
          <div className="visual-glow"></div>
          <div className="dashboard">
            <div className="dashboard-top">
              <div className="mini-brand"><span>W</span> WENORAQ</div>
              <span className="preview-label">ILLUSTRATIVE PREVIEW</span>
            </div>
            <div className="dashboard-heading"><div><small>PROPERTY OVERVIEW</small><h2>Your day, at a glance.</h2></div><span className="today-pill">TODAY</span></div>
            <div className="stat-grid">
              <article><small>OCCUPANCY</small><strong>86<sup>%</sup></strong><div className="progress"><i></i></div><span>Sample data</span></article>
              <article><small>COLLECTIONS</small><strong>₹2.4<sup>L</sup></strong><span className="stat-note">Monthly · sample</span></article>
              <article><small>OPEN REQUESTS</small><strong>08</strong><span className="stat-note">Needs attention</span></article>
            </div>
            <div className="dashboard-list">
              <div className="list-heading">ACTIVITY SNAPSHOT <span>CONCEPT UI</span></div>
              <div className="activity-row"><span className="activity-icon green">↗</span><div><b>Resident check-in</b><small>Room 204 · Sample activity</small></div><span className="activity-state">Complete</span></div>
              <div className="activity-row"><span className="activity-icon amber">⌁</span><div><b>Maintenance request</b><small>Bathroom · Sample activity</small></div><span className="activity-state waiting">Open</span></div>
              <div className="activity-row"><span className="activity-icon blue">₹</span><div><b>Payment recorded</b><small>Monthly rent · Sample activity</small></div><span className="activity-state">Recorded</span></div>
            </div>
            <div className="dashboard-bottom"><span><i></i> PRODUCT CONCEPT</span><span>WENORAQ / 01</span></div>
          </div>
          <div className="floating-note"><span>✳</span><div><b>Every stay matters.</b><small>Designed around people, not just rooms.</small></div></div>
        </div>
        <div className="hero-index"><span>01</span><i></i> A BETTER WAY TO OPERATE</div>
      </section>

      <div className="audience-strip"><span>DESIGNED FOR</span><b>PG OPERATORS</b><i></i><b>HOSTELS</b><i></i><b>CO-LIVING BRANDS</b><i></i><b>MULTI-PROPERTY BUSINESSES</b></div>

      <section className="section platform-section" id="platform">
        <div className="section-intro">
          <div className="eyebrow light-eyebrow">01 / THE PLATFORM</div>
          <h2>All the details.<br /><em>One clear picture.</em></h2>
          <p>Running accommodation involves hundreds of small, connected jobs. WENORAQ brings those workflows into one operating layer, so teams can spend less time chasing information and more time improving the stay.</p>
        </div>
        <div className="capability-grid">
          {capabilities.map((item) => (
            <article className="capability-card" key={item.number}>
              <div className="capability-top"><span>{item.number}</span><b aria-hidden="true">{item.icon}</b></div>
              <h3>{item.title}</h3><p>{item.description}</p><span className="card-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="journey-section" id="journey">
        <div className="journey-heading">
          <div className="eyebrow light-eyebrow">02 / THE RESIDENT JOURNEY</div>
          <h2>From first hello<br />to <em>farewell.</em></h2>
          <p>A resident’s experience doesn’t happen in one department. Keep each stage connected, with the right context available to the right people.</p>
        </div>
        <div className="journey-steps">
          {journey.map(([number, title, description], index) => (
            <article className="journey-step" key={number}>
              <div className="step-marker"><span>{number}</span>{index !== journey.length - 1 && <i></i>}</div>
              <div><h3>{title}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="business-section" id="businesses">
        <div className="business-copy">
          <div className="eyebrow">03 / MADE FOR ACCOMMODATION</div>
          <h2>Different spaces.<br /><em>Shared clarity.</em></h2>
          <p>Whether you manage one property or operate across brands and locations, the platform is being designed to reflect how your business is organised.</p>
          <a className="inline-link" href="https://github.com/Wenodh/WENORAQ" target="_blank" rel="noreferrer">Explore the product direction <span>↗</span></a>
        </div>
        <div className="business-types">
          <article><span>01</span><div><h3>PG operators</h3><p>Bring beds, residents, rent and daily tasks into view.</p></div><b>↗</b></article>
          <article><span>02</span><div><h3>Hostel teams</h3><p>Coordinate stays, wardens, meals and resident services.</p></div><b>↗</b></article>
          <article><span>03</span><div><h3>Co-living brands</h3><p>Create consistent operations across multiple properties.</p></div><b>↗</b></article>
        </div>
      </section>

      <section className="brand-section">
        <div className="brand-panel">
          <div className="brand-copy">
            <div className="eyebrow">04 / YOUR BUSINESS, YOUR IDENTITY</div>
            <h2>Built to fit<br /><em>your brand.</em></h2>
            <p>WENORAQ is being designed as a configurable, multi-tenant platform — with business, brand and property-level organisation, plus a white-label resident experience.</p>
            <a className="inline-link" href="https://github.com/Wenodh/WENORAQ" target="_blank" rel="noreferrer">See what we’re building <span>↗</span></a>
          </div>
          <div className="portal-mockup" aria-label="Illustrative white-label resident portal">
            <div className="portal-browser"><i></i><i></i><i></i><span>resident.yourbrand.example</span></div>
            <div className="portal-content"><div className="portal-logo">Y<span>.</span></div><small>YOUR RESIDENT PORTAL · CONCEPT</small><h3>Welcome<br />to your space.</h3><div className="portal-rule"></div><div className="portal-skeleton"><i></i><i></i><i></i></div></div>
            <div className="portal-caption">A BRANDABLE RESIDENT EXPERIENCE</div>
          </div>
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-watermark" aria-hidden="true">W</div>
        <div className="eyebrow light-eyebrow">WENORAQ / THE NEXT CHAPTER</div>
        <h2>Where better<br /><em>living begins.</em></h2>
        <p>Thoughtful operations make room for better experiences.</p>
        <a className="button button-primary" href="https://github.com/Wenodh/WENORAQ" target="_blank" rel="noreferrer">Follow the journey on GitHub <span>↗</span></a>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#"><span className="brand-mark">W</span><span>WENORAQ</span></a>
        <span className="footer-tagline">Where better living begins.</span>
        <a href="https://github.com/Wenodh/WENORAQ" target="_blank" rel="noreferrer">Open-source project <span>↗</span></a>
        <small>© {new Date().getFullYear()} WENORAQ</small>
      </footer>
    </main>
  );
}
