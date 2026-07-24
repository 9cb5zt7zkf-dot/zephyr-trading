const fs = require("fs");
const path = require("path");
const {
  SITE, OFFICES, SERVICES, INDUSTRIES, FAQS, IMAGES,
  PATHWAYS, CAPABILITY_STRIP, PROCESS_STEPS, PROCESS_DISCLAIMER, TRUST_POINTS,
  COMPANY,
} = require("./data.js");
const { page, breadcrumb, networkGraphic } = require("./templates.js");
const { icon } = require("./icons.js");

const OUT = __dirname;

function write(rel, html){
  const full = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html, "utf8");
  console.log("wrote", rel);
}

function capabilityStrip(){
  return `<div class="capability-strip">
    ${CAPABILITY_STRIP.map(c => `<div class="cap" data-reveal>${c.label}</div>`).join("\n")}
  </div>`;
}

// Row patterns always sum to 6 columns so grid auto-placement never leaves a blank gap cell.
const ROW_PATTERNS = [[4,2],[2,4],[3,3]];
function serviceCard(s, prefix, i){
  const row = ROW_PATTERNS[Math.floor(i/2) % ROW_PATTERNS.length];
  const span = row[i % 2];
  return `<a href="${prefix}services/${s.slug}.html" class="service-card" style="grid-column:span ${span};" data-reveal>
    <div>
      <div class="icon">${icon(s.icon)}</div>
      <h3>${s.title}</h3>
      <p>${s.short}</p>
    </div>
    <span class="link-arrow">Explore ${icon("arrow", "")}</span>
  </a>`;
}

function ctaBand(prefix, heading, sub){
  return `<section class="cta-band container" data-reveal>
    <h2>${heading}</h2>
    <p class="lede">${sub}</p>
    <div class="hero-actions">
      <a href="${prefix}contact.html" class="btn-primary"><span>Submit a Trade Requirement ${icon("arrow")}</span></a>
      <a href="${prefix}services/index.html" class="btn-ghost"><span>View All Services</span></a>
    </div>
  </section>`;
}

function processSteps(){
  const first = PROCESS_STEPS.slice(0,4);
  const rest = PROCESS_STEPS.slice(4);
  // Each row is sized to its own exact item count (inline grid-template-columns)
  // so auto-placement never leaves a blank hairline-colored gap cell.
  function row(items, offset){
    return `<div class="process-row" style="grid-template-columns:repeat(${items.length},1fr);" data-reveal>
      ${items.map((s,i) => `<div class="process-step"><div class="p-num">0${i+1+offset}</div><h3>${s.step}</h3><p>${s.detail}</p></div>`).join("\n")}
    </div>`;
  }
  return `${row(first,0)}
    <div style="margin-top:1px;">${row(rest,4)}</div>
    <p class="process-disclaimer" data-reveal>${PROCESS_DISCLAIMER}</p>`;
}

function trustGrid(){
  return `<div class="trust-grid" data-reveal>
    ${TRUST_POINTS.map(t => `<div class="trust-cell"><div class="t-title">${t.title}</div><div class="t-detail">${t.detail}</div></div>`).join("\n")}
  </div>`;
}

/* ===================== HOME ===================== */
function buildHome(){
  const body = `
  <section class="hero">
    <div class="hero-media"><img src="${IMAGES.heroDubai}" alt="Dubai Business Bay skyline at golden hour"></div>
    <div class="container hero-content">
      <div class="hero-grid" style="grid-template-columns:1fr;">
        <div>
          <span class="eyebrow">Dubai · Addis Ababa · Shenzhen</span>
          <h1>${SITE.tagline}</h1>
          <p class="lede hero-sub">${SITE.descriptionShort}</p>
          <div class="hero-actions">
            <a href="contact.html" class="btn-primary"><span>Submit a Trade Requirement ${icon("arrow")}</span></a>
            <a href="services/index.html" class="btn-ghost"><span>Explore Our Capabilities</span></a>
          </div>
          <div class="office-labels" data-reveal>
            ${OFFICES.map(o => `<div class="office-label"><div class="ol-city">${o.city}</div><p>${o.blurb}</p></div>`).join("\n")}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="border-bottom">
    <div class="container">${capabilityStrip()}</div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">Trade Pathways</span>
        <h2>How can we support your trade requirement?</h2>
      </div>
      <div class="pathway-grid">
        ${PATHWAYS.map(p => `<a href="${p.href}" class="pathway-card" data-reveal>
          <div>
            <div class="icon">${icon(p.icon)}</div>
            <h3>${p.title}</h3>
            <p>${p.detail}</p>
          </div>
          <span class="link-arrow">Get started ${icon("arrow")}</span>
        </a>`).join("\n")}
      </div>
    </div>
  </section>

  <section class="section bg-2 border-top border-bottom">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">Global Network</span>
        <h2>One coordinated network, three markets.</h2>
        <p class="lede">Our teams in Dubai, Addis Ababa and Shenzhen coordinate sourcing, procurement and logistics across the Middle East, Africa and Asia.</p>
      </div>
      <div data-reveal>${networkGraphic()}</div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">Trade Process</span>
        <h2>How a trade requirement moves from enquiry to delivery.</h2>
      </div>
      ${processSteps()}
    </div>
  </section>

  <section class="section bg-2 border-top border-bottom">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">Why Work With Us</span>
        <h2>Operational coordination, not generic promises.</h2>
      </div>
      ${trustGrid()}
    </div>
  </section>

  <section class="section border-top">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">Who We Serve</span>
        <h2>Governments, contractors and global buyers.</h2>
      </div>
      <div class="industry-rows" data-reveal>
        ${INDUSTRIES.slice(0,6).map((ind,i) => `<div class="industry-row"><span class="idx">0${i+1}</span><h3>${ind.name}</h3><p>${ind.detail}</p></div>`).join("\n")}
      </div>
      <div style="margin-top:32px;"><a href="industries.html" class="link-arrow">View all industries we serve ${icon("arrow")}</a></div>
    </div>
  </section>

  ${ctaBand("", "Ready to move your trade requirement forward?", "Tell us what you need sourced, exported or shipped. A member of our team will follow up to confirm scope.")}
  `;
  write("index.html", page({
    path: "/index.html",
    title: "Zephyr Trading: International Procurement, Sourcing &amp; Logistics",
    description: SITE.descriptionShort,
    body,
  }));
}

/* ===================== ABOUT ===================== */
function buildAbout(){
  const body = `
  <section class="hero compact">
    <div class="hero-media"><img src="${IMAGES.heroDubai}" alt="Dubai skyline"></div>
    <div class="container hero-content">
      ${breadcrumb("/about.html", [{label:"Home", href:"index.html"},{label:"About"}])}
      <span class="eyebrow">About Zephyr Trading</span>
      <h1>An independent trading company, coordinated across three markets.</h1>
      <p class="lede hero-sub">Zephyr Trading coordinates sourcing, procurement, logistics and export for buyers working across the Middle East, Africa and Asia, through operational teams in Dubai, Addis Ababa and Shenzhen.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="zigzag" data-reveal>
        <div class="zigzag-body">
          <span class="eyebrow">What We Do</span>
          <h2 class="h3">A single coordinated point of contact across three markets</h2>
          <p class="body-text">Buyers sourcing from Asia, Africa or the Middle East often have to manage separate suppliers, inspectors and freight forwarders across time zones. Zephyr Trading coordinates that process from one point of contact, with local teams in Dubai, Addis Ababa and Shenzhen supporting sourcing, verification, documentation and logistics for each transaction.</p>
        </div>
        <div class="zigzag-media">
          <img src="${IMAGES.factoryShenzhen}" alt="Factory floor in Shenzhen">
          <span class="frame-label">Shenzhen coordination</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section bg-2 border-top border-bottom">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">How We Work</span>
        <h2>Operational coordination, not generic promises.</h2>
        <p class="lede">Every engagement is scoped individually. Final pricing, inspection, documentation and delivery arrangements are confirmed separately for each transaction.</p>
      </div>
      ${trustGrid()}
    </div>
  </section>

  <section class="section border-top">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">Global Presence</span>
        <h2>Where we operate.</h2>
        <p class="lede">United Arab Emirates · Ethiopia · China, with trade coordination extending across the Middle East, Africa and Asia.</p>
      </div>
      <div data-reveal>${networkGraphic()}</div>
      <div style="margin-top:32px;"><a href="offices.html" class="link-arrow">View our global offices ${icon("arrow")}</a></div>
    </div>
  </section>

  ${ctaBand("", "Work with a coordinated trade partner.", "Speak with our team about your next sourcing or procurement requirement.")}
  `;
  write("about.html", page({
    path: "/about.html",
    title: "About Zephyr Trading: International Trade &amp; Procurement",
    description: "Zephyr Trading coordinates sourcing, procurement, logistics and export across Dubai, Addis Ababa and Shenzhen.",
    body,
  }));
}

/* ===================== SERVICES INDEX ===================== */
function buildServicesIndex(){
  const body = `
  <section class="hero compact">
    <div class="hero-blueprint"><div class="ghost-icon">${icon("network")}</div></div>
    <div class="container hero-content">
      ${breadcrumb("/services/index.html", [{label:"Home", href:"../index.html"},{label:"Services"}])}
      <span class="eyebrow">Our Services</span>
      <h1>Twelve trade disciplines, coordinated as one service.</h1>
      <p class="lede hero-sub">Every service below is coordinated by a dedicated team across our Dubai, Addis Ababa and Shenzhen offices.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="services-grid">
        ${SERVICES.map((s,i) => serviceCard(s, "../", i)).join("\n")}
      </div>
    </div>
  </section>
  ${ctaBand("../", "Don't see exactly what you need?", "Our sourcing network extends beyond these twelve categories. Submit a trade requirement and we'll confirm feasibility.")}
  `;
  write("services/index.html", page({
    path: "/services/index.html",
    title: "Services · Zephyr Trading",
    description: "Procurement, China sourcing, import and export, construction materials, machinery, vehicles, coffee, sesame, agriculture, livestock, logistics and government procurement.",
    body,
  }));
}

/* ===================== SERVICE DETAIL PAGES ===================== */
function buildServicePages(){
  SERVICES.forEach((s) => {
    const related = SERVICES.filter(x => x.slug !== s.slug).sort(() => 0.5 - Math.random()).slice(0,3);
    const heroMedia = s.slug === "china-sourcing"
      ? `<div class="hero-media"><img src="${IMAGES.factoryShenzhen}" alt="${s.title}"></div>`
      : (s.slug === "cargo-logistics" ? `<div class="hero-media"><img src="${IMAGES.portTerminal}" alt="${s.title}"></div>`
      : (s.slug === "import-export" ? `<div class="hero-media"><img src="${IMAGES.cargoShip}" alt="${s.title}"></div>`
      : `<div class="hero-blueprint"><div class="ghost-icon">${icon(s.icon)}</div></div>`));

    const body = `
  <section class="hero compact">
    ${heroMedia}
    <div class="container hero-content">
      ${breadcrumb(`/services/${s.slug}.html`, [{label:"Home", href:"../index.html"},{label:"Services", href:"index.html"},{label:s.title}])}
      <span class="eyebrow">Service</span>
      <h1>${s.hero}</h1>
      <p class="lede hero-sub">${s.intro}</p>
      <div class="hero-actions">
        <a href="../contact.html?service=${s.slug}" class="btn-primary"><span>Submit a Trade Requirement ${icon("arrow")}</span></a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">What's Included</span>
        <h2>${s.title}</h2>
      </div>
      <div class="zigzag" data-reveal>
        <div class="zigzag-body">
          <ul>
            ${s.points.map(p => `<li>${icon("check")}${p}</li>`).join("\n")}
          </ul>
        </div>
        <div class="zigzag-body">
          <p class="body-text">${s.short} Each engagement is coordinated by a single point of contact who manages sourcing, verification, documentation and freight according to the agreed scope.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section bg-2 border-top border-bottom">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">How It Works</span>
        <h2>Our process</h2>
      </div>
      <div class="process-row" data-reveal>
        ${s.process.map((step,i) => `<div class="process-step"><div class="p-num">0${i+1}</div><h3>${step.step}</h3><p>${step.detail}</p></div>`).join("\n")}
      </div>
      <p class="process-disclaimer" data-reveal>${PROCESS_DISCLAIMER}</p>
    </div>
  </section>

  <section class="section border-top">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">Related Services</span>
        <h2>You may also need</h2>
      </div>
      <div class="related-grid" data-reveal>
        ${related.map(r => `<a href="${r.slug}.html" class="related-card"><div class="icon">${icon(r.icon)}</div><h3>${r.title}</h3><p style="color:var(--white-dim);font-size:14px;margin-top:10px;">${r.short}</p></a>`).join("\n")}
      </div>
    </div>
  </section>

  ${ctaBand("../", `Ready to start with ${s.title}?`, "Share your specification, volume and destination, and our team will return a quotation.")}
    `;
    write(`services/${s.slug}.html`, page({
      path: `/services/${s.slug}.html`,
      title: `${s.title} · Zephyr Trading`,
      description: s.short,
      body,
    }));
  });
}

/* ===================== ETHIOPIA EXPORTS HUB ===================== */
function buildEthiopiaExports(){
  const related = SERVICES.filter(s => ["coffee-export","sesame-export","agricultural-products","livestock"].includes(s.slug));
  const body = `
  <section class="hero compact">
    <div class="hero-blueprint"><div class="ghost-icon">${icon("leaf")}</div></div>
    <div class="container hero-content">
      ${breadcrumb("/ethiopia-exports.html", [{label:"Home", href:"index.html"},{label:"Export from Ethiopia"}])}
      <span class="eyebrow">Trade Pathway</span>
      <h1>Export Products from Ethiopia</h1>
      <p class="lede hero-sub">For coffee, sesame, pulses, oilseeds, livestock, meat and other approved commodities, coordinated through our Addis Ababa office.</p>
      <div class="hero-actions">
        <a href="contact.html?service=ethiopia-exports" class="btn-primary"><span>Submit a Trade Requirement ${icon("arrow")}</span></a>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">Categories</span>
        <h2>Choose a category to see the full service page</h2>
      </div>
      <div class="services-grid">
        ${related.map((s,i) => serviceCard(s, "", i)).join("\n")}
      </div>
    </div>
  </section>
  <section class="section bg-2 border-top border-bottom">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">Trade Process</span>
        <h2>How an Ethiopia export requirement is coordinated</h2>
      </div>
      ${processSteps()}
    </div>
  </section>
  ${ctaBand("", "Have a product in mind?", "Submit your specification, volume and destination, and our Addis Ababa team will confirm feasibility.")}
  `;
  write("ethiopia-exports.html", page({
    path: "/ethiopia-exports.html",
    title: "Export Products from Ethiopia · Zephyr Trading",
    description: "Coffee, sesame, pulses, oilseeds, livestock and other approved commodities, coordinated for export through our Addis Ababa office.",
    body,
  }));
}

/* ===================== UAE PROCUREMENT HUB ===================== */
function buildUaeProcurement(){
  const related = SERVICES.filter(s => ["vehicles-export","used-machinery","construction-materials","government-procurement","international-procurement","import-export"].includes(s.slug));
  const body = `
  <section class="hero compact">
    <div class="hero-media"><img src="${IMAGES.heroDubai}" alt="Dubai skyline"></div>
    <div class="container hero-content">
      ${breadcrumb("/uae-procurement.html", [{label:"Home", href:"index.html"},{label:"Procure from the UAE"}])}
      <span class="eyebrow">Trade Pathway</span>
      <h1>Procure from the UAE</h1>
      <p class="lede hero-sub">For vehicles, construction materials, machinery and commercial supply, coordinated through our Dubai office.</p>
      <div class="hero-actions">
        <a href="contact.html?service=uae-procurement" class="btn-primary"><span>Submit a Trade Requirement ${icon("arrow")}</span></a>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">Categories</span>
        <h2>Choose a category to see the full service page</h2>
      </div>
      <div class="services-grid">
        ${related.map((s,i) => serviceCard(s, "", i)).join("\n")}
      </div>
    </div>
  </section>
  <section class="section bg-2 border-top border-bottom">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">Trade Process</span>
        <h2>How a UAE procurement requirement is coordinated</h2>
      </div>
      ${processSteps()}
    </div>
  </section>
  ${ctaBand("", "Have a procurement requirement?", "Submit your specification, volume and destination, and our Dubai team will confirm feasibility.")}
  `;
  write("uae-procurement.html", page({
    path: "/uae-procurement.html",
    title: "Procure from the UAE · Zephyr Trading",
    description: "Vehicles, construction materials, machinery and commercial supply, coordinated for procurement through our Dubai office.",
    body,
  }));
}

/* ===================== INDUSTRIES ===================== */
function buildIndustries(){
  const body = `
  <section class="hero compact">
    <div class="hero-blueprint"><div class="ghost-icon">${icon("shield")}</div></div>
    <div class="container hero-content">
      ${breadcrumb("/industries.html", [{label:"Home", href:"index.html"},{label:"Industries"}])}
      <span class="eyebrow">Who We Serve</span>
      <h1>Coordinated procurement for buyers who operate at scale.</h1>
      <p class="lede hero-sub">Governments, contractors, importers and manufacturers work with Zephyr Trading to coordinate procurement across our three markets.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="industry-rows" data-reveal>
        ${INDUSTRIES.map((ind,i) => `<div class="industry-row"><span class="idx">0${i+1}</span><h3>${ind.name}</h3><p>${ind.detail}</p></div>`).join("\n")}
      </div>
    </div>
  </section>
  <section class="section bg-2 border-top border-bottom">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="eyebrow">We Operate In</span>
        <h2>United Arab Emirates · Ethiopia · China</h2>
        <p class="lede">Trade coordination extends across the Middle East, Africa and Asia depending on the transaction.</p>
      </div>
      <div data-reveal>${networkGraphic()}</div>
    </div>
  </section>
  ${ctaBand("", "Tell us about your requirement.", "Whichever sector you operate in, we'll match you with the right service line and point of contact.")}
  `;
  write("industries.html", page({
    path: "/industries.html",
    title: "Industries We Serve · Zephyr Trading",
    description: "Zephyr Trading coordinates procurement for governments, contractors, importers, exporters, distributors, manufacturers, NGOs, developers and agricultural businesses.",
    body,
  }));
}

/* ===================== GLOBAL OFFICES ===================== */
function buildOffices(){
  const body = `
  <section class="hero compact">
    <div class="hero-media"><img src="${IMAGES.heroDubai}" alt="Dubai Business Bay skyline"></div>
    <div class="container hero-content">
      ${breadcrumb("/offices.html", [{label:"Home", href:"index.html"},{label:"Global Offices"}])}
      <span class="eyebrow">Global Offices</span>
      <h1>Three offices, one coordinated network.</h1>
      <p class="lede hero-sub">Each Zephyr Trading office coordinates a distinct part of the value chain, from sourcing in Shenzhen to agricultural export coordination in Addis Ababa to commercial coordination in Dubai.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div data-reveal style="margin-bottom:64px;">${networkGraphic()}</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:32px;" data-reveal>
        ${OFFICES.map(o => `
        <div class="office-card">
          <div class="office-media"><img src="${o.image}" alt="${o.city} office"></div>
          <div class="office-body">
            <span class="office-tag">${o.role}</span>
            <h3>${o.city}, ${o.country}</h3>
            <p class="office-loc">${o.district} · ${o.region}</p>
            <ul>
              ${o.specialties.map(sp => `<li>${sp}</li>`).join("\n")}
            </ul>
          </div>
        </div>`).join("\n")}
      </div>
    </div>
  </section>

  ${ctaBand("", "Reach the office closest to your supply chain.", "Whether you need sourcing in Asia, agricultural export coordination in Africa, or a Gulf-based point of contact, our teams work as one.")}
  `;
  write("offices.html", page({
    path: "/offices.html",
    title: "Global Offices · Zephyr Trading",
    description: "Zephyr Trading operates from Business Bay Dubai, Piazza Addis Ababa, and Coco Park Shenzhen.",
    body,
  }));
}

/* ===================== PROJECTS ===================== */
function buildProjects(){
  const verified = COMPANY.verifiedProjects || [];
  const listOrPlaceholder = verified.length
    ? `<div class="post-grid" data-reveal>
        ${verified.map(p => `<div class="post-card"><span class="post-tag">${p.tag}</span><h3>${p.title}</h3><p>${p.detail}</p></div>`).join("\n")}
      </div>`
    : `<div data-reveal style="max-width:640px;border:1px solid var(--hairline);padding:48px 40px;">
        <span class="eyebrow">In Progress</span>
        <h3 class="h3" style="margin-top:18px;">Verified case studies are being prepared.</h3>
        <p class="body-text" style="margin-top:16px;">We publish project details only once they can be documented and verified. Submit a trade requirement and, where relevant, our team can share references directly.</p>
      </div>`;
  const body = `
  <section class="hero compact">
    <div class="hero-blueprint"><div class="ghost-icon">${icon("building")}</div></div>
    <div class="container hero-content">
      ${breadcrumb("/projects.html", [{label:"Home", href:"index.html"},{label:"Projects"}])}
      <span class="eyebrow">Projects</span>
      <h1>Verified project references.</h1>
      <p class="lede hero-sub">We publish case studies here once they can be documented and verified, rather than illustrative examples.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      ${listOrPlaceholder}
    </div>
  </section>
  ${ctaBand("", "Have a project in mind?", "Share your scope and timeline. We'll tell you plainly whether we're the right fit.")}
  `;
  write("projects.html", page({
    path: "/projects.html",
    title: "Projects · Zephyr Trading",
    description: "Verified sourcing, procurement and logistics project references from Zephyr Trading.",
    body,
  }));
}

/* ===================== FAQ ===================== */
function buildFaq(){
  const body = `
  <section class="hero compact">
    <div class="hero-blueprint"><div class="ghost-icon">${icon("route")}</div></div>
    <div class="container hero-content">
      ${breadcrumb("/faq.html", [{label:"Home", href:"index.html"},{label:"FAQ"}])}
      <span class="eyebrow">FAQ</span>
      <h1>Answers before you ask.</h1>
      <p class="lede hero-sub">Common questions from buyers, contractors and government procurement teams working with Zephyr Trading.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div style="max-width:820px;" data-reveal>
        ${FAQS.map(f => `<div class="faq-item">
          <button class="faq-q"><span>${f.q}</span><span class="q-icon">${icon("plus")}</span></button>
          <div class="faq-a"><div class="faq-a-inner">${f.a}</div></div>
        </div>`).join("\n")}
      </div>
    </div>
  </section>
  ${ctaBand("", "Still have a question?", "Submit a trade requirement or question and our team will follow up.")}
  `;
  write("faq.html", page({
    path: "/faq.html",
    title: "FAQ · Zephyr Trading",
    description: "Frequently asked questions about Zephyr Trading's procurement, sourcing, logistics and export coordination.",
    body,
  }));
}

/* ===================== INSIGHTS ===================== */
const INSIGHTS = [
  { tag: "Sourcing", title: "What factory audits actually catch, and what they miss", meta: "6 min read", detail: "A practical look at what supplier verification covers, from capability checks to compliance documentation." },
  { tag: "Logistics", title: "Ocean vs. air freight: choosing the right mode for your cargo", meta: "5 min read", detail: "How landed cost, lead time and cargo type should determine your freight mode, not habit." },
  { tag: "Trade Finance", title: "Letters of credit, explained for first-time importers", meta: "7 min read", detail: "A plain-language walkthrough of how LCs protect both buyer and seller in cross-border trade." },
  { tag: "Agriculture", title: "Grading Ethiopian coffee for export: a buyer's primer", meta: "6 min read", detail: "What cupping scores, processing methods and origin can tell a buyer about a lot of green coffee." },
  { tag: "Construction", title: "Sourcing structural steel without compromising on spec", meta: "5 min read", detail: "How to review mill certificates and grade compliance before materials leave the factory." },
  { tag: "Compliance", title: "A buyer's guide to government tender documentation", meta: "8 min read", detail: "The recurring compliance requirements that trip up first-time tender bidders." },
];
function buildInsights(){
  const body = `
  <section class="hero compact">
    <div class="hero-blueprint"><div class="ghost-icon">${icon("globe")}</div></div>
    <div class="container hero-content">
      ${breadcrumb("/insights.html", [{label:"Home", href:"index.html"},{label:"Insights"}])}
      <span class="eyebrow">Insights</span>
      <h1>Field notes from global trade.</h1>
      <p class="lede hero-sub">Practical, general guidance from our procurement, sourcing and logistics teams in Dubai, Addis Ababa and Shenzhen.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="post-grid" data-reveal>
        ${INSIGHTS.map(p => `<div class="post-card"><span class="post-tag">${p.tag}</span><h3>${p.title}</h3><p>${p.detail}</p><div class="post-meta">${p.meta}</div></div>`).join("\n")}
      </div>
    </div>
  </section>
  ${ctaBand("", "Want sourcing guidance for your category?", "Our team can walk you through the specifics for your product, market and destination.")}
  `;
  write("insights.html", page({
    path: "/insights.html",
    title: "Insights · Zephyr Trading",
    description: "Practical guidance on sourcing, procurement, logistics and trade finance from the Zephyr Trading team.",
    body,
  }));
}

/* ===================== CONTACT (Trade Requirement form) ===================== */
function buildContact(){
  const hasDirectContact = !!(COMPANY.email || COMPANY.phone || COMPANY.whatsapp);
  const infoBlocks = [];
  if (COMPANY.email) infoBlocks.push(`<div class="info-block"><h4>Email</h4><a href="mailto:${COMPANY.email}">${COMPANY.email}</a></div>`);
  if (COMPANY.phone) infoBlocks.push(`<div class="info-block"><h4>Phone</h4><a href="tel:${COMPANY.phone.replace(/\s/g,'')}">${COMPANY.phone}</a></div>`);
  if (COMPANY.whatsapp) infoBlocks.push(`<div class="info-block"><h4>WhatsApp</h4><a href="https://wa.me/${COMPANY.whatsapp.replace(/[^\d]/g,'')}">${COMPANY.whatsapp}</a></div>`);
  infoBlocks.push(`<div class="info-block"><h4>Dubai Office</h4><p>${COMPANY.offices.dubai.line}</p></div>`);
  infoBlocks.push(`<div class="info-block"><h4>Shenzhen Office</h4><p>${COMPANY.offices.shenzhen.line}</p></div>`);
  infoBlocks.push(`<div class="info-block"><h4>Addis Ababa Office</h4><p>${COMPANY.offices.addisAbaba.line}</p></div>`);
  if (COMPANY.workingHours) infoBlocks.push(`<div class="info-block"><h4>Working Hours</h4><p>${COMPANY.workingHours}</p></div>`);
  if (!hasDirectContact) infoBlocks.unshift(`<div class="info-block"><p class="body-text">Submit the form and a member of our team will follow up directly. We are publishing direct phone and email contact details here shortly.</p></div>`);

  const body = `
  <section class="hero compact">
    <div class="hero-blueprint"><div class="ghost-icon">${icon("mail")}</div></div>
    <div class="container hero-content">
      ${breadcrumb("/contact.html", [{label:"Home", href:"index.html"},{label:"Contact"}])}
      <span class="eyebrow">Trade Requirement</span>
      <h1>Submit a trade requirement.</h1>
      <p class="lede hero-sub">Tell us what you need sourced, exported or shipped, and a member of our team will follow up to confirm scope, pricing and next steps.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="contact-grid">
        <form class="contact-form" id="contact-form" data-reveal>
          <div class="field"><label for="name">Full name</label><input id="name" name="name" type="text" required></div>
          <div class="field"><label for="company">Company</label><input id="company" name="company" type="text"></div>
          <div class="field"><label for="email">Email</label><input id="email" name="email" type="email" required></div>
          <div class="field"><label for="service">Service of interest</label>
            <select id="service" name="service">
              <option value="">Select a service</option>
              ${SERVICES.map(s => `<option value="${s.slug}">${s.title}</option>`).join("\n")}
              <option value="ethiopia-exports">Export from Ethiopia (general)</option>
              <option value="uae-procurement">Procure from the UAE (general)</option>
              <option value="other">Other / not sure</option>
            </select>
          </div>
          <div class="field"><label for="product">Product / commodity</label><input id="product" name="product" type="text" placeholder="e.g. green coffee beans, structural steel, sedan fleet"></div>
          <div class="field"><label for="volume">Volume / quantity</label><input id="volume" name="volume" type="text" placeholder="e.g. 1 x 40ft container, 500 units"></div>
          <div class="field"><label for="destination">Destination</label><input id="destination" name="destination" type="text" placeholder="City, country"></div>
          <div class="field"><label for="message">Additional details</label><textarea id="message" name="message" required placeholder="Origin preference, target timeline, specification, or anything else relevant"></textarea></div>
          <button type="submit" class="btn-primary" style="align-self:flex-start;"><span>Submit a Trade Requirement ${icon("arrow")}</span></button>
          <p id="form-status" style="color:var(--gold);font-size:14px;"></p>
        </form>
        <div class="contact-info" data-reveal>
          ${infoBlocks.join("\n          ")}
        </div>
      </div>
    </div>
  </section>
  <script>
    (function(){
      var params = new URLSearchParams(window.location.search);
      var svc = params.get("service");
      if(svc){
        var select = document.getElementById("service");
        if(select){ for(var i=0;i<select.options.length;i++){ if(select.options[i].value === svc){ select.selectedIndex = i; break; } } }
      }
    })();
  </script>
  `;
  write("contact.html", page({
    path: "/contact.html",
    title: "Submit a Trade Requirement · Zephyr Trading",
    description: "Submit a trade requirement to Zephyr Trading's coordination team in Dubai, Addis Ababa and Shenzhen.",
    body,
  }));
}

/* ===================== SEO files ===================== */
function buildSeoFiles(){
  const pages = ["/", "/about.html", "/services/index.html", ...SERVICES.map(s=>`/services/${s.slug}.html`), "/industries.html", "/offices.html", "/projects.html", "/faq.html", "/insights.html", "/contact.html", "/ethiopia-exports.html", "/uae-procurement.html"];
  const domain = COMPANY.domain || "example-placeholder.invalid"; // replace once a production domain is confirmed in company-data.js
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url><loc>https://${domain}${p}</loc></url>`).join("\n")}
</urlset>`;
  write("sitemap.xml", sitemap);
  write("robots.txt", `User-agent: *\nAllow: /\nSitemap: https://${domain}/sitemap.xml\n`);
}

buildHome();
buildAbout();
buildServicesIndex();
buildServicePages();
buildEthiopiaExports();
buildUaeProcurement();
buildIndustries();
buildOffices();
buildProjects();
buildFaq();
buildInsights();
buildContact();
buildSeoFiles();

console.log("\nDone. Generated", 12 + SERVICES.length, "pages.");
