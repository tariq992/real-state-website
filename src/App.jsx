import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

const IMG = {
  hero: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85",
  p1: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
  p2: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  p3: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
  p4: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85",
  p5: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
  p6: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85",
  interior: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
  interior2: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
  agent1: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=85",
  agent2: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=85",
  agent3: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=85",
  agent4: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=700&q=85",
  city1: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=85",
  city2: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=900&q=85",
  city3: "https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?auto=format&fit=crop&w=900&q=85",
};

const properties = [
  { id: 1, title: "Canyon Glass House", location: "Los Angeles, CA", price: 3850000, type: "House", beds: 5, baths: 4, area: 4720, image: IMG.p1, status: "For Sale", featured: true },
  { id: 2, title: "Pacific Crest Villa", location: "Malibu, CA", price: 6200000, type: "Villa", beds: 6, baths: 6, area: 6100, image: IMG.p2, status: "For Sale", featured: true },
  { id: 3, title: "NoMad Sky Residence", location: "New York, NY", price: 14800, type: "Penthouse", beds: 3, baths: 3, area: 2450, image: IMG.p3, status: "For Rent", featured: true },
  { id: 4, title: "Desert Modern Retreat", location: "Palm Springs, CA", price: 2750000, type: "House", beds: 4, baths: 4, area: 3890, image: IMG.p4, status: "For Sale" },
  { id: 5, title: "Austin Ridge Estate", location: "Austin, TX", price: 1985000, type: "House", beds: 4, baths: 3, area: 3650, image: IMG.p5, status: "For Sale" },
  { id: 6, title: "Brickell Bay Penthouse", location: "Miami, FL", price: 11900, type: "Penthouse", beds: 3, baths: 3, area: 2780, image: IMG.p6, status: "For Rent" },
];

const agents = [
  { name: "Daniel Laurent", role: "Managing Partner", phone: "(310) 555-0142", image: IMG.agent1 },
  { name: "Sophia Bennett", role: "Luxury Property Advisor", phone: "(212) 555-0188", image: IMG.agent2 },
  { name: "Maya Rodriguez", role: "Senior Property Advisor", phone: "(305) 555-0164", image: IMG.agent3 },
  { name: "Oliver Chen", role: "Investment Specialist", phone: "(512) 555-0137", image: IMG.agent4 },
];

function go(path) {
  window.location.hash = path === "/" ? "#/" : `#${path}`;
}

function useRoute() {
  const read = () => (window.location.hash || "#/").slice(1);
  const [route, setRoute] = useState(read());

  useEffect(() => {
    const update = () => {
      setRoute(read());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return route;
}

function price(p) {
  if (p.status === "For Rent") return `$${p.price.toLocaleString()}/mo`;
  return `$${p.price.toLocaleString()}`;
}

function Header({ route }) {
  const [menu, setMenu] = useState(false);

  useEffect(() => setMenu(false), [route]);

  const items = [
    ["/", "Home"],
    ["/properties", "Properties"],
    ["/agents", "Agents"],
    ["/about", "About"],
    ["/contact", "Contact"],
  ];

  return (
    <header className="header">
      <div className="container nav">
        <button className="logo" onClick={() => go("/")}>
          <span className="logoIcon">A</span>
          <span>
            <strong>AURELIA</strong>
            <small>ESTATES</small>
          </span>
        </button>

        <nav className="desktopNav">
          {items.map(([path, label]) => (
            <button
              key={path}
              className={route === path || (path !== "/" && route.startsWith(path)) ? "active" : ""}
              onClick={() => go(path)}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="navRight">
          <a className="phone" href="tel:+18005550184">(800) 555-0184</a>
          <button className="primary small" onClick={() => go("/sell")}>Sell Property</button>
          <button className="menuBtn" onClick={() => setMenu(!menu)}>{menu ? "✕" : "☰"}</button>
        </div>
      </div>

      {menu && (
        <div className="mobileNav">
          {items.map(([path, label]) => (
            <button key={path} onClick={() => go(path)}>{label}</button>
          ))}
          <button onClick={() => go("/sell")}>Sell Property</button>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footerGrid">
        <div>
          <div className="footerLogo">AURELIA <span>ESTATES</span></div>
          <p>Distinctive homes. Personal representation. Local expertise with a global point of view.</p>
        </div>

        <div>
          <h4>Explore</h4>
          <button onClick={() => go("/properties")}>Properties</button>
          <button onClick={() => go("/agents")}>Our Agents</button>
          <button onClick={() => go("/sell")}>Sell with us</button>
        </div>

        <div>
          <h4>Company</h4>
          <button onClick={() => go("/about")}>About</button>
          <button onClick={() => go("/contact")}>Contact</button>
          <a href="mailto:hello@aureliaestates.com">hello@aureliaestates.com</a>
        </div>

        <div>
          <h4>Offices</h4>
          <p>Los Angeles · New York<br />Miami · Austin</p>
        </div>
      </div>
      <div className="container copyright">
        <span>© 2026 Aurelia Estates</span>
        <span>Privacy · Terms · Equal Housing Opportunity</span>
      </div>
    </footer>
  );
}

function PropertyCard({ property, favorites, toggleFavorite }) {
  const saved = favorites.includes(property.id);

  return (
    <article className="propertyCard">
      <div className="propertyImage" onClick={() => go(`/property/${property.id}`)}>
        <img src={property.image} alt={property.title} />
        <span className="propertyStatus">{property.status}</span>
        <button
          className={`saveBtn ${saved ? "saved" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(property.id);
          }}
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>

      <div className="propertyBody">
        <div className="priceRow">
          <strong>{price(property)}</strong>
          <span>{property.type}</span>
        </div>
        <h3 onClick={() => go(`/property/${property.id}`)}>{property.title}</h3>
        <p className="muted">{property.location}</p>
        <div className="specs">
          <span>{property.beds} Beds</span>
          <span>{property.baths} Baths</span>
          <span>{property.area.toLocaleString()} sq ft</span>
        </div>
      </div>
    </article>
  );
}

function SectionTitle({ eyebrow, title, text, center = false }) {
  return (
    <div className={`sectionTitle ${center ? "center" : ""}`}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Home({ favorites, toggleFavorite }) {
  const [buyRent, setBuyRent] = useState("Buy");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("All");

  function handleSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("status", buyRent === "Buy" ? "For Sale" : "For Rent");
    if (location) params.set("location", location);
    if (type !== "All") params.set("type", type);
    window.location.hash = `#/properties?${params.toString()}`;
  }

  return (
    <>
      <section className="hero">
        <img src={IMG.hero} alt="Luxury modern home" />
        <div className="heroShade" />
        <div className="container heroContent">
          <span className="eyebrow light">Curated homes · Expert representation</span>
          <h1>Find a home<br />that feels <em>like you.</em></h1>
          <p>Exceptional residences, local expertise and a more personal approach to real estate.</p>

          <form className="heroSearch" onSubmit={handleSearch}>
            <div className="searchTabs">
              <button type="button" className={buyRent === "Buy" ? "active" : ""} onClick={() => setBuyRent("Buy")}>Buy</button>
              <button type="button" className={buyRent === "Rent" ? "active" : ""} onClick={() => setBuyRent("Rent")}>Rent</button>
            </div>

            <div className="searchBox">
              <label>
                <span>Location</span>
                <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City or neighborhood" />
              </label>
              <label>
                <span>Property Type</span>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option>All</option>
                  <option>House</option>
                  <option>Villa</option>
                  <option>Penthouse</option>
                </select>
              </label>
              <button className="primary searchButton">Search Properties</button>
            </div>
          </form>
        </div>
      </section>

      <section className="stats">
        <div className="container statsGrid">
          <div><strong>$1.2B+</strong><span>Property Sales</span></div>
          <div><strong>18</strong><span>Years Experience</span></div>
          <div><strong>42</strong><span>Expert Advisors</span></div>
          <div><strong>96%</strong><span>Repeat & Referral</span></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="titleRow">
            <SectionTitle
              eyebrow="Featured Portfolio"
              title="Homes worth discovering."
              text="A considered selection of exceptional residences represented by Aurelia."
            />
            <button className="textButton" onClick={() => go("/properties")}>View all properties →</button>
          </div>

          <div className="propertyGrid">
            {properties.filter((p) => p.featured).map((p) => (
              <PropertyCard key={p.id} property={p} favorites={favorites} toggleFavorite={toggleFavorite} />
            ))}
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container split">
          <div className="bigImage">
            <img src={IMG.interior} alt="Luxury interior" />
          </div>
          <div className="splitContent">
            <SectionTitle eyebrow="The Aurelia Approach" title="Real estate is personal. Our service should be too." />
            <p className="lead">We combine market intelligence, strong negotiation and exceptional presentation with genuinely personal service.</p>

            <div className="serviceList">
              <div><b>01</b><span><strong>Strategic advice</strong><p>Clear recommendations backed by current market evidence.</p></span></div>
              <div><b>02</b><span><strong>Private access</strong><p>Connections to both public and quietly available opportunities.</p></span></div>
              <div><b>03</b><span><strong>Complete support</strong><p>One trusted advisor from first conversation through closing.</p></span></div>
            </div>

            <button className="outline" onClick={() => go("/about")}>Learn about Aurelia →</button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Explore by market" title="Where do you want to live?" center />

          <div className="cityGrid">
            <button onClick={() => go("/properties")} className="cityCard large">
              <img src={IMG.city1} alt="Los Angeles" />
              <span><small>124 listings</small><strong>Los Angeles</strong></span>
            </button>
            <button onClick={() => go("/properties")} className="cityCard">
              <img src={IMG.city2} alt="New York" />
              <span><small>89 listings</small><strong>New York</strong></span>
            </button>
            <button onClick={() => go("/properties")} className="cityCard">
              <img src={IMG.city3} alt="Miami" />
              <span><small>74 listings</small><strong>Miami</strong></span>
            </button>
          </div>
        </div>
      </section>

      <section className="darkSection">
        <div className="container darkGrid">
          <div>
            <span className="eyebrow light">A better way to sell</span>
            <h2>Your home deserves more than a listing.</h2>
            <p>We build a tailored launch strategy around pricing, presentation, targeted marketing and private buyer outreach.</p>
            <button className="whiteButton" onClick={() => go("/sell")}>Discover our selling strategy →</button>
          </div>
          <img src={IMG.agent2} alt="Property advisor" />
        </div>
      </section>

      <section className="section cream">
        <div className="container">
          <SectionTitle eyebrow="Client Stories" title="Trusted for what matters most." center />
          <div className="testimonialGrid">
            {[
              ["Aurelia understood the difference between finding a property and finding the right home. The whole process felt thoughtful and personal.", "Camille & James R."],
              ["Their market knowledge was excellent. We launched with a clear strategy and closed above our target.", "Marcus T."],
              ["They filtered the noise and only showed us properties that matched how we actually wanted to live.", "Nina K."],
            ].map(([q, n]) => (
              <article key={n}>
                <span className="quote">“</span>
                <p>{q}</p>
                <strong>{n}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Properties({ favorites, toggleFavorite }) {
  const params = useMemo(() => {
    const q = window.location.hash.split("?")[1] || "";
    return new URLSearchParams(q);
  }, []);

  const [status, setStatus] = useState(params.get("status") || "All");
  const [location, setLocation] = useState(params.get("location") || "");
  const [type, setType] = useState(params.get("type") || "All");
  const [beds, setBeds] = useState("Any");
  const [sort, setSort] = useState("Featured");
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    let list = properties.filter((p) => {
      const statusOk = status === "All" || p.status === status;
      const typeOk = type === "All" || p.type === type;
      const locationOk = !location || p.location.toLowerCase().includes(location.toLowerCase());
      const bedsOk = beds === "Any" || p.beds >= Number(beds);
      return statusOk && typeOk && locationOk && bedsOk;
    });

    if (sort === "Price Low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "Price High") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [status, location, type, beds, sort]);

  function reset() {
    setStatus("All");
    setLocation("");
    setType("All");
    setBeds("Any");
  }

  return (
    <>
      <PageHero eyebrow="Property Portfolio" title="Find your next address." text="Explore a curated collection of distinctive homes for sale and lease." />

      <section className="section propertiesSection">
        <div className="container">
          <div className="propertySearchTop">
            <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Search city, neighborhood or address" />
            <button className="filterToggle" onClick={() => setShowFilters(!showFilters)}>Filters {showFilters ? "−" : "+"}</button>
          </div>

          <div className="listingLayout">
            <aside className={`filters ${showFilters ? "show" : ""}`}>
              <div className="filterHead">
                <strong>Refine Search</strong>
                <button onClick={reset}>Reset</button>
              </div>

              <label>
                Listing Type
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option>All</option>
                  <option>For Sale</option>
                  <option>For Rent</option>
                </select>
              </label>

              <label>
                Property Type
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option>All</option>
                  <option>House</option>
                  <option>Villa</option>
                  <option>Penthouse</option>
                </select>
              </label>

              <label>
                Minimum Bedrooms
                <select value={beds} onChange={(e) => setBeds(e.target.value)}>
                  <option>Any</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                </select>
              </label>

              <div className="fakePrice">
                <span>Price Range</span>
                <div><input placeholder="Min" /><input placeholder="Max" /></div>
              </div>

              <button className="primary full" onClick={() => setShowFilters(false)}>Apply Filters</button>
            </aside>

            <div className="results">
              <div className="resultsTop">
                <div><strong>{results.length} residences</strong><span>Curated for your search</span></div>
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option>Featured</option>
                  <option>Price Low</option>
                  <option>Price High</option>
                </select>
              </div>

              {results.length ? (
                <div className="propertyGrid two">
                  {results.map((p) => (
                    <PropertyCard key={p.id} property={p} favorites={favorites} toggleFavorite={toggleFavorite} />
                  ))}
                </div>
              ) : (
                <div className="empty">
                  <h3>No properties found.</h3>
                  <p>Try changing your search filters.</p>
                  <button className="outline" onClick={reset}>Clear Filters</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function PropertyDetails({ id, favorites, toggleFavorite, notify }) {
  const p = properties.find((x) => x.id === Number(id)) || properties[0];
  const saved = favorites.includes(p.id);

  function submit(e) {
    e.preventDefault();
    e.currentTarget.reset();
    notify("Tour request received. An advisor will contact you shortly.");
  }

  return (
    <>
      <section className="detailHeader container">
        <button className="back" onClick={() => go("/properties")}>← Back to properties</button>
        <div className="detailTitle">
          <div>
            <span className="eyebrow">{p.status}</span>
            <h1>{p.title}</h1>
            <p>{p.location}</p>
          </div>
          <div className="detailPrice">
            <small>{p.status === "For Rent" ? "Monthly" : "Offered at"}</small>
            <strong>{price(p)}</strong>
            <button onClick={() => toggleFavorite(p.id)}>{saved ? "♥ Saved" : "♡ Save"}</button>
          </div>
        </div>
      </section>

      <section className="detailGallery container">
        <img className="mainPhoto" src={p.image} alt={p.title} />
        <img src={IMG.interior} alt="Interior" />
        <img src={IMG.interior2} alt="Interior" />
      </section>

      <section className="section">
        <div className="container detailLayout">
          <main>
            <div className="detailSpecs">
              <div><strong>{p.beds}</strong><span>Bedrooms</span></div>
              <div><strong>{p.baths}</strong><span>Bathrooms</span></div>
              <div><strong>{p.area.toLocaleString()}</strong><span>Sq Ft</span></div>
              <div><strong>2</strong><span>Parking</span></div>
            </div>

            <article className="detailCopy">
              <SectionTitle eyebrow="The Residence" title="Architecture, comfort and a remarkable sense of place." />
              <p>This distinctive residence combines thoughtful architecture, natural light and refined materials with an effortless indoor-outdoor lifestyle. Generous social spaces, private bedroom suites and carefully considered details create a home that feels both impressive and comfortable.</p>
              <p>The kitchen is designed for daily living and entertaining, while the primary suite offers privacy, generous storage and a spa-inspired bathroom. Outside, landscaped areas create a calm backdrop for dining, relaxing and gathering.</p>
            </article>

            <article className="featuresBlock">
              <SectionTitle eyebrow="Features & Amenities" title="Designed around everyday living." />
              <div className="featureGrid">
                {["Chef's kitchen", "Private pool", "Smart home system", "Walk-in wardrobes", "Home office", "Outdoor entertaining", "Security system", "EV charging"].map((x) => (
                  <span key={x}>✓ {x}</span>
                ))}
              </div>
            </article>

            <article className="simpleMap">
              <div className="mapVisual"><span>⌖</span></div>
              <div>
                <SectionTitle eyebrow="Location" title={p.location} />
                <p>A sought-after address close to excellent dining, schools, shopping and everyday amenities.</p>
              </div>
            </article>
          </main>

          <aside className="tourCard">
            <div className="advisor">
              <img src={IMG.agent2} alt="Sophia Bennett" />
              <span><strong>Sophia Bennett</strong><small>Listing Advisor</small></span>
            </div>
            <h3>Interested in this residence?</h3>
            <p>Schedule a private showing or request more information.</p>

            <form onSubmit={submit}>
              <div className="twoInputs">
                <input required placeholder="First name" />
                <input required placeholder="Last name" />
              </div>
              <input required type="email" placeholder="Email address" />
              <input placeholder="Phone number" />
              <input type="date" />
              <textarea rows="4" placeholder="Message" />
              <button className="primary full">Request Private Tour</button>
            </form>

            <a href="tel:+12125550188" className="contactAdvisor">(212) 555-0188</a>
          </aside>
        </div>
      </section>
    </>
  );
}

function Agents() {
  return (
    <>
      <PageHero eyebrow="Our People" title="Expertise you can feel." text="Experienced advisors, deeply connected to their markets and committed to representing every client with clarity and care." />
      <section className="section">
        <div className="container">
          <div className="introSplit">
            <SectionTitle eyebrow="A Different Standard" title="Great representation starts with the right person." />
            <p>Our advisors combine deep local knowledge with commercial instinct, design awareness and a strong network of buyers, sellers and industry partners.</p>
          </div>

          <div className="agentGrid">
            {agents.map((a) => (
              <article className="agentCard" key={a.name}>
                <img src={a.image} alt={a.name} />
                <div>
                  <h3>{a.name}</h3>
                  <span>{a.role}</span>
                </div>
                <a href={`tel:${a.phone}`}>{a.phone}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="darkCta">
        <div className="container darkCtaInner">
          <div>
            <span className="eyebrow light">Careers at Aurelia</span>
            <h2>Do your best work with people who care.</h2>
          </div>
          <div>
            <p>We're building a modern real estate company for advisors who value craft, collaboration and long-term relationships.</p>
            <button className="whiteButton">Explore Careers →</button>
          </div>
        </div>
      </section>
    </>
  );
}

function About() {
  return (
    <>
      <PageHero eyebrow="About Aurelia" title="Built around better representation." text="A modern real estate company created to bring more thought, taste and accountability to buying and selling exceptional property." />

      <section className="section">
        <div className="container aboutGrid">
          <div className="year">2008<span>Founded</span></div>
          <div>
            <SectionTitle eyebrow="Our Story" title="Independent by design. Personal by nature." />
            <p className="lead">Aurelia began with a simple belief: real estate works better when clients receive senior-level attention, honest advice and beautiful execution.</p>
            <p>What started as a boutique Los Angeles advisory has grown into a connected team serving leading residential markets across the United States. We remain independent, allowing us to make decisions around our clients rather than a franchise playbook.</p>
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="container">
          <SectionTitle eyebrow="What Guides Us" title="A few things we don't compromise on." />
          <div className="values">
            {[
              ["01", "Clarity over pressure", "We give clients clear options, useful context and the room to make confident decisions."],
              ["02", "Taste with purpose", "Great presentation is not decoration. It creates attention and helps a property stand apart."],
              ["03", "Details create trust", "Preparation, communication and follow-through are the foundation of professional service."],
              ["04", "Relationships outlast deals", "We focus on long-term trust, not just the next transaction."],
            ].map(([n, t, d]) => (
              <article key={n}>
                <span>{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container imageText">
          <img src={IMG.interior2} alt="Luxury property interior" />
          <div>
            <SectionTitle eyebrow="Our Reach" title="Local knowledge. Global connection." />
            <p>From Los Angeles to New York, Miami and Austin, our advisors collaborate across markets to connect the right people with the right opportunities.</p>
            <button className="outline" onClick={() => go("/agents")}>Meet Our Advisors →</button>
          </div>
        </div>
      </section>
    </>
  );
}

function Sell({ notify }) {
  function submit(e) {
    e.preventDefault();
    e.currentTarget.reset();
    notify("Your confidential valuation request has been received.");
  }

  return (
    <>
      <section className="sellHero">
        <img src={IMG.p2} alt="Luxury house" />
        <div className="sellShade" />
        <div className="container sellContent">
          <span className="eyebrow light">Sell with Aurelia</span>
          <h1>Your home is unique.<br /><em>Your strategy should be too.</em></h1>
          <p>Thoughtful positioning, exceptional presentation and precise execution designed to achieve the strongest possible result.</p>
          <button className="whiteButton" onClick={() => document.getElementById("valuation").scrollIntoView({ behavior: "smooth" })}>Request a Valuation →</button>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Our Selling Process" title="A considered plan from day one." />
          <div className="process">
            {[
              ["01", "Listen & assess", "We understand your priorities, timing and property before recommending the best strategy."],
              ["02", "Position & prepare", "Pricing, preparation and creative direction are built around the right buyer audience."],
              ["03", "Launch with intent", "High-quality visuals, targeted marketing and private outreach create meaningful attention."],
              ["04", "Negotiate & close", "We manage every conversation, deadline and detail to protect your result."],
            ].map(([n, t, p]) => (
              <article key={n}><span>{n}</span><h3>{t}</h3><p>{p}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cream" id="valuation">
        <div className="container valuationGrid">
          <div>
            <SectionTitle eyebrow="Confidential Property Valuation" title="What could your property achieve today?" />
            <p>Share a few details and one of our local advisors will prepare a no-obligation market perspective.</p>
          </div>

          <form className="formCard" onSubmit={submit}>
            <input required placeholder="Property address" />
            <div className="twoInputs">
              <select required defaultValue=""><option value="" disabled>Property type</option><option>House</option><option>Villa</option><option>Apartment</option><option>Land</option></select>
              <select required defaultValue=""><option value="" disabled>Bedrooms</option><option>1–2</option><option>3</option><option>4</option><option>5+</option></select>
            </div>
            <div className="twoInputs"><input required placeholder="First name" /><input required placeholder="Last name" /></div>
            <div className="twoInputs"><input required type="email" placeholder="Email" /><input placeholder="Phone" /></div>
            <textarea rows="4" placeholder="Anything else we should know?" />
            <button className="primary full">Request My Valuation</button>
          </form>
        </div>
      </section>
    </>
  );
}

function Contact({ notify }) {
  function submit(e) {
    e.preventDefault();
    e.currentTarget.reset();
    notify("Message sent successfully. Our team will contact you soon.");
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's start a conversation." text="Buying, selling, investing—or simply exploring what comes next? We'd be glad to help." />

      <section className="section">
        <div className="container contactGrid">
          <div className="contactInfo">
            <SectionTitle eyebrow="Get in Touch" title="Tell us how we can help." />
            <p>Complete the form and the right person from our team will get back to you, usually within one business day.</p>

            <div className="contactRows">
              <div><span>Call</span><a href="tel:+18005550184">(800) 555-0184</a></div>
              <div><span>Email</span><a href="mailto:hello@aureliaestates.com">hello@aureliaestates.com</a></div>
              <div><span>Office</span><strong>8742 Melrose Avenue, West Hollywood, CA</strong></div>
            </div>
          </div>

          <form className="formCard" onSubmit={submit}>
            <div className="twoInputs"><input required placeholder="First name" /><input required placeholder="Last name" /></div>
            <input required type="email" placeholder="Email address" />
            <input placeholder="Phone number" />
            <select defaultValue="">
              <option value="" disabled>I'm interested in...</option>
              <option>Buying a property</option>
              <option>Selling a property</option>
              <option>Renting a property</option>
              <option>Investment advice</option>
            </select>
            <textarea required rows="6" placeholder="Tell us how we can help" />
            <button className="primary full">Send Message</button>
          </form>
        </div>
      </section>
    </>
  );
}

function PageHero({ eyebrow, title, text }) {
  return (
    <section className="pageHero">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

function Toast({ text, clear }) {
  useEffect(() => {
    if (!text) return;
    const t = setTimeout(clear, 3200);
    return () => clearTimeout(t);
  }, [text, clear]);

  if (!text) return null;
  return <div className="toast">✓ {text}</div>;
}

export default function App() {
  const route = useRoute();
  const [favorites, setFavorites] = useState([2]);
  const [message, setMessage] = useState("");

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  }

  let page;
  const match = route.match(/^\/property\/(\d+)/);

  if (match) {
    page = <PropertyDetails id={match[1]} favorites={favorites} toggleFavorite={toggleFavorite} notify={setMessage} />;
  } else if (route.startsWith("/properties")) {
    page = <Properties favorites={favorites} toggleFavorite={toggleFavorite} />;
  } else if (route === "/agents") {
    page = <Agents />;
  } else if (route === "/about") {
    page = <About />;
  } else if (route === "/sell") {
    page = <Sell notify={setMessage} />;
  } else if (route === "/contact") {
    page = <Contact notify={setMessage} />;
  } else {
    page = <Home favorites={favorites} toggleFavorite={toggleFavorite} />;
  }

  return (
    <div>
      <Header route={route} />
      <main>{page}</main>
      <Footer />
      <Toast text={message} clear={() => setMessage("")} />
    </div>
  );
}
