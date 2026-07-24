// Zephyr Trading — site content data
// Single source of truth consumed by generate.js to build every static page.
// Company-specific / verifiable-claim data lives in company-data.js — this
// file holds copy and service structure only.

const COMPANY = require("./company-data.js");

const IMAGES = {
  heroDubai: "https://d8j0ntlcm91z4.cloudfront.net/user_3GPUrszhwk9uuGjfy7vy7fBwtGj/hf_20260724_145953_eb1e3897-15bc-4801-a59e-dae864667972.png",
  factoryShenzhen: "https://d8j0ntlcm91z4.cloudfront.net/user_3GPUrszhwk9uuGjfy7vy7fBwtGj/hf_20260724_150117_119cdadc-72be-44f3-83e3-83ad0cd27c17.png",
  portTerminal: "https://d8j0ntlcm91z4.cloudfront.net/user_3GPUrszhwk9uuGjfy7vy7fBwtGj/hf_20260724_150120_b1ff454c-e256-4f45-8fbb-afa7a3129bc1.png",
  cargoShip: "https://d8j0ntlcm91z4.cloudfront.net/user_3GPUrszhwk9uuGjfy7vy7fBwtGj/hf_20260724_150123_084d8d02-37af-4158-b029-6a9e4f63e23d.png",
};

// Zephyr Trading is an independent company. It does not present itself as a
// division, subsidiary or service line of any other Zephyr-named business.
const SITE = {
  name: "Zephyr Trading",
  tagline: "Global sourcing and trade, managed from the ground.",
  descriptionShort:
    "Zephyr Trading connects buyers, suppliers and logistics partners through operational networks in Dubai, Addis Ababa and Shenzhen, coordinating sourcing, procurement, inspection, documentation and shipment according to each client's commercial requirements.",
  copyrightLine: "© 2026 Zephyr Trading. All rights reserved.",
};

const OFFICES = [
  {
    slug: "dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    district: "Business Bay",
    role: "Commercial Coordination",
    region: "Middle East &amp; Gulf",
    blurb: "Commercial coordination, vehicles, machinery and construction supply.",
    specialties: [
      "Commercial and corporate procurement coordination",
      "Trade documentation support",
      "Regional commercial coordination",
      "Single point of contact for regional buyers",
    ],
    image: IMAGES.heroDubai,
  },
  {
    slug: "addis-ababa",
    city: "Addis Ababa",
    country: "Ethiopia",
    district: "Piazza",
    role: "Agricultural Export Coordination",
    region: "East Africa",
    blurb: "Coffee, sesame, agricultural commodities and Ethiopian exports.",
    specialties: [
      "Coffee sourcing and export coordination",
      "Sesame and pulses aggregation",
      "Livestock and meat export coordination",
      "Quality grading support",
    ],
    image: IMAGES.factoryShenzhen,
  },
  {
    slug: "shenzhen",
    city: "Shenzhen",
    country: "China",
    district: "Coco Park",
    role: "Sourcing &amp; Manufacturing Coordination",
    region: "Asia Pacific",
    blurb: "Product sourcing, factory coordination, quality control and cargo consolidation.",
    specialties: [
      "Factory verification coordination",
      "OEM and private label production",
      "Quality control coordination",
      "Container consolidation",
    ],
    image: IMAGES.factoryShenzhen,
  },
];

// ---------------------------------------------------------------------------
// Homepage: three commercial pathways (replaces the old 12-card service grid
// as the primary homepage navigation device)
// ---------------------------------------------------------------------------
const PATHWAYS = [
  {
    key: "china",
    title: "Source Products from China",
    detail: "For customized products, commercial goods, machinery, equipment and private-label manufacturing.",
    icon: "factory",
    href: "services/china-sourcing.html",
  },
  {
    key: "ethiopia",
    title: "Export Products from Ethiopia",
    detail: "For coffee, sesame, pulses, oilseeds, livestock, meat and other approved commodities.",
    icon: "leaf",
    href: "ethiopia-exports.html",
  },
  {
    key: "uae",
    title: "Procure from the UAE",
    detail: "For vehicles, construction materials, machinery and commercial supply.",
    icon: "building",
    href: "uae-procurement.html",
  },
];

// Qualitative capability strip — replaces the old numeric stats row.
// Deliberately non-numeric: see the audit note in generate.js about not
// inventing statistics that cannot currently be verified.
const CAPABILITY_STRIP = [
  { label: "Three Operational Markets" },
  { label: "Multi-Category Procurement" },
  { label: "Buyer-Specific Quality Control" },
  { label: "International Logistics Coordination" },
];

const PROCESS_STEPS = [
  { step: "Requirement Review", detail: "Your product, volume, origin and destination are reviewed to confirm scope." },
  { step: "Product or Supplier Sourcing", detail: "Suitable suppliers or product options are identified from our network." },
  { step: "Commercial Quotation", detail: "An itemized quotation is prepared for your review and approval." },
  { step: "Verification and Inspection", detail: "Supplier or product verification is coordinated where required." },
  { step: "Documentation", detail: "Export, customs and compliance documentation is prepared for the shipment." },
  { step: "Logistics Coordination", detail: "Freight and delivery are coordinated through licensed logistics partners." },
  { step: "Delivery Follow-Up", detail: "Shipment status is tracked through to confirmed delivery." },
];
const PROCESS_DISCLAIMER = "Final scope, pricing, inspection, documentation and delivery arrangements are confirmed separately for each transaction.";

// Trust section — operational evidence, not unverifiable marketing claims.
const TRUST_POINTS = [
  { title: "Local Coordination in Three Markets", detail: "Operational presence in Dubai, Addis Ababa and Shenzhen." },
  { title: "Clear Quotation Process", detail: "Itemized quotations scoped to your specification before any commitment." },
  { title: "Supplier &amp; Product Verification Options", detail: "Verification can be coordinated to match the product and transaction." },
  { title: "Inspection Coordination", detail: "Inspections may be arranged through qualified third parties." },
  { title: "Shipment Documentation Support", detail: "Export, customs and compliance paperwork prepared per shipment." },
  { title: "One Commercial Point of Contact", detail: "A single contact coordinates your requirement from enquiry to delivery." },
];

const SERVICES = [
  {
    slug: "international-procurement",
    nav: "Procurement",
    title: "International Procurement",
    short: "We coordinate sourcing of products from suppliers across our network, with verification arranged according to the transaction.",
    icon: "globe",
    hero: "Structured sourcing, coordinated end to end.",
    intro:
      "Zephyr Trading coordinates the procurement cycle on your behalf: identifying suppliers, negotiating commercial terms, arranging inspection where required, and coordinating delivery. Our teams in Dubai, Addis Ababa and Shenzhen support sourcing across these markets.",
    points: [
      "Supplier identification across Asia, Africa and the Middle East, with verification coordinated as required",
      "Itemized quotations prepared for each engagement",
      "A single point of contact for each engagement",
      "Coordination from purchase order through to delivery, according to agreed scope",
    ],
    process: [
      { step: "Brief", detail: "You define the specification, volume and target price." },
      { step: "Source", detail: "We identify candidate suppliers against your criteria." },
      { step: "Verify", detail: "Factory audits and sample review can be arranged, alongside price negotiation." },
      { step: "Deliver", detail: "Production coordination, shipping and customs clearance support to the agreed delivery point." },
    ],
  },
  {
    slug: "china-sourcing",
    nav: "China Sourcing",
    title: "China Product Sourcing",
    short: "Our Shenzhen coordination team supports clients sourcing products from Chinese factories.",
    icon: "factory",
    hero: "Coordinated access to Chinese manufacturing.",
    intro:
      "Our Shenzhen team is based in one of the world's densest manufacturing corridors, coordinating supplier contact and, where required, factory visits and inspection, rather than relying on email-only sourcing.",
    points: [
      "Supplier identification and background review",
      "Factory inspections can be arranged through qualified partners",
      "Price negotiation coordinated on your behalf",
      "Quality checks coordinated at key production stages",
      "OEM and private label manufacturing support",
      "Product customization and packaging coordination",
      "Factory visits can be arranged for clients on request",
    ],
    process: [
      { step: "Identify", detail: "We shortlist candidate factories for your product category." },
      { step: "Inspect", detail: "On-site checks can be arranged to review capability, capacity and compliance." },
      { step: "Produce", detail: "OEM, private label or custom packaging runs coordinated with the factory." },
      { step: "Ship", detail: "Container loading, customs documentation and delivery coordination to the agreed point." },
    ],
  },
  {
    slug: "import-export",
    nav: "Import &amp; Export",
    title: "Import &amp; Export",
    short: "Trade coordination across the UAE, China, Ethiopia, Africa, the Middle East and other markets.",
    icon: "route",
    hero: "Trade routes supported by documentation and coordination.",
    intro:
      "Every cross-border shipment depends on a chain of documents, approvals and handoffs. Zephyr Trading coordinates that chain for you, from initial procurement through to delivery, working with licensed partners for insurance and freight.",
    points: [
      "Import and export documentation prepared for each shipment",
      "Trade finance guidance, including letter-of-credit documentation support",
      "Cargo insurance coordinated through licensed insurance partners",
      "Delivery tracked through our office network to the destination",
    ],
    process: [
      { step: "Procure", detail: "Goods are sourced and purchase terms confirmed." },
      { step: "Document", detail: "Export licences, certificates of origin and customs paperwork prepared." },
      { step: "Ship", detail: "Ocean, air, rail or road freight booked according to your timeline." },
      { step: "Insure &amp; Deliver", detail: "Cargo insurance and final delivery coordinated to destination." },
    ],
  },
  {
    slug: "construction-materials",
    nav: "Construction Materials",
    title: "Construction Materials",
    short: "Supply coordination for steel, cement, tiles, sanitary ware, electrical materials and industrial products.",
    icon: "building",
    hero: "Construction materials, sourced and coordinated at scale.",
    intro:
      "From structural steel to finishing materials, Zephyr Trading coordinates supply for contractors, developers and project buyers, sourcing from manufacturers within our network.",
    points: [
      "Steel, cement and structural materials",
      "Tiles, sanitary ware and finishing products",
      "Electrical materials and HVAC systems",
      "Pipes and industrial-grade materials",
      "Heavy equipment and infrastructure products",
      "Bulk purchasing coordination for large-scale projects",
    ],
    process: [
      { step: "Specify", detail: "Project requirements, grades and standards confirmed." },
      { step: "Source", detail: "Materials sourced from manufacturers within our network." },
      { step: "Quality Check", detail: "Specification compliance reviewed before dispatch, where arranged." },
      { step: "Deliver", detail: "Freight and logistics coordinated to the job site." },
    ],
  },
  {
    slug: "used-machinery",
    nav: "Machinery",
    title: "Used Machinery",
    short: "Sourcing and export coordination for industrial, construction, agricultural and mining machinery.",
    icon: "gear",
    hero: "Heavy equipment, sourced and coordinated for export.",
    intro:
      "We coordinate sourcing and export of used and refurbished machinery, arranging condition reporting and inspection where the buyer requires it, so purchasing decisions are made on available information.",
    points: [
      "Industrial and construction machinery",
      "Agricultural and mining equipment",
      "Generators and compressors",
      "Forklifts, excavators, loaders, bulldozers and cranes",
      "Condition reporting and inspection coordinated on request",
    ],
    process: [
      { step: "Request", detail: "Tell us the machine type, application and budget." },
      { step: "Locate", detail: "We identify available units matching your specification." },
      { step: "Inspect", detail: "Condition, hours and maintenance history reviewed where available." },
      { step: "Ship", detail: "Export documentation and freight coordinated to destination." },
    ],
  },
  {
    slug: "vehicles-export",
    nav: "Vehicles",
    title: "Vehicles Export",
    short: "Sourcing and export coordination for luxury vehicles, commercial vehicles, SUVs, pickups, buses and trucks.",
    icon: "truck",
    hero: "Vehicle sourcing and export, coordinated to destination.",
    intro:
      "Zephyr Trading coordinates vehicle sourcing for private buyers, corporate fleets and tender processes, from private automobiles to commercial transport.",
    points: [
      "Luxury and commercial vehicles",
      "SUVs, pickups, buses and trucks",
      "Heavy transport and specialty vehicles",
      "Fleet supply coordination for corporate clients",
      "Support for tender documentation and bulk allocation requests",
    ],
    process: [
      { step: "Specify", detail: "Vehicle type, quantity and destination confirmed." },
      { step: "Source", detail: "Units identified through dealer and manufacturer contacts." },
      { step: "Prepare", detail: "Pre-export inspection and documentation coordinated." },
      { step: "Export", detail: "Shipping, customs and delivery coordinated to destination port or site." },
    ],
  },
  {
    slug: "coffee-export",
    nav: "Coffee",
    title: "Coffee Export",
    short: "Ethiopian coffee sourcing: green beans, roasted coffee and private label programs.",
    icon: "leaf",
    hero: "Ethiopian coffee, sourced and coordinated for export.",
    intro:
      "Our Addis Ababa team coordinates with growers and washing stations to source Ethiopian coffee for export, with grading and documentation arranged to match buyer requirements.",
    points: [
      "Green coffee bean sourcing",
      "Roasted coffee programs",
      "Private label packaging coordination",
      "Commercial and bulk export volumes",
      "Traceability documentation coordinated where available",
    ],
    process: [
      { step: "Select", detail: "Origin, grade and processing method confirmed with the buyer." },
      { step: "Grade", detail: "Cupping and quality grading arranged against buyer requirements." },
      { step: "Pack", detail: "Private label or bulk packaging coordinated for export." },
      { step: "Ship", detail: "Export documentation and freight coordinated to destination market." },
    ],
  },
  {
    slug: "sesame-export",
    nav: "Sesame",
    title: "Sesame Export",
    short: "Sourcing and export coordination for natural, hulled and organic sesame from East Africa.",
    icon: "seed",
    hero: "East African sesame, graded and coordinated for export.",
    intro:
      "Ethiopia is a significant sesame-producing origin. Zephyr Trading coordinates aggregation, grading and export of natural, hulled and organic sesame for buyers across multiple markets.",
    points: [
      "Natural sesame seed",
      "Hulled sesame",
      "Organic sesame, subject to certification availability",
      "Bulk export volumes",
      "Quality grading and moisture testing coordinated per shipment",
    ],
    process: [
      { step: "Aggregate", detail: "Sesame sourced from regional growers and cooperatives." },
      { step: "Grade", detail: "Purity, oil content and moisture reviewed against buyer specification." },
      { step: "Pack", detail: "Bulk or bagged packaging coordinated per buyer specification." },
      { step: "Ship", detail: "Export documentation and freight coordinated to destination." },
    ],
  },
  {
    slug: "agricultural-products",
    nav: "Agriculture",
    title: "Agricultural Products",
    short: "Sourcing coordination for pulses, oil seeds, beans, spices, commercial crops and fresh produce.",
    icon: "sprout",
    hero: "Commercial agriculture, coordinated for export.",
    intro:
      "Beyond coffee and sesame, our East Africa team coordinates sourcing and export of pulses, oil seeds, spices and fresh produce for commercial and retail buyers.",
    points: [
      "Pulses and oil seeds",
      "Beans and commercial crops",
      "Spices",
      "Fresh produce",
      "Bulk purchasing coordination and export documentation",
    ],
    process: [
      { step: "Plan", detail: "Volumes, season and specification confirmed with the buyer." },
      { step: "Aggregate", detail: "Product sourced from growers and regional cooperatives." },
      { step: "Inspect", detail: "Quality, grading and phytosanitary checks coordinated as required by destination." },
      { step: "Export", detail: "Documentation and freight coordinated to destination market." },
    ],
  },
  {
    slug: "livestock",
    nav: "Livestock",
    title: "Livestock",
    short: "Sourcing coordination for live cattle export, meat export and halal-certified meat, subject to certification.",
    icon: "cattle",
    hero: "Livestock and meat trade, coordinated to required standards.",
    intro:
      "Zephyr Trading coordinates sourcing and export of live cattle and meat products, working with accredited abattoirs and veterinary authorities where halal or other certification is required.",
    points: [
      "Live cattle export coordination",
      "Meat export coordination",
      "Halal certification support, subject to accreditation availability",
      "Livestock sourcing and aggregation",
      "Veterinary and health certification support coordinated with relevant authorities",
    ],
    process: [
      { step: "Source", detail: "Livestock sourced and inspected at origin." },
      { step: "Certify", detail: "Veterinary health and halal certification coordinated with accredited bodies." },
      { step: "Prepare", detail: "Processing, packaging or live transport arrangements confirmed." },
      { step: "Export", detail: "Documentation, cold chain and freight coordinated to destination." },
    ],
  },
  {
    slug: "cargo-logistics",
    nav: "Logistics",
    title: "Cargo &amp; Logistics",
    short: "Ocean, air, rail and road freight coordinated through licensed partners, from China and East Africa to worldwide destinations.",
    icon: "ship",
    hero: "Freight and logistics, coordinated end to end.",
    intro:
      "Our logistics desk coordinates cargo from China and East Africa to destinations worldwide, working with licensed freight and customs partners for ocean, air, rail and road freight, consolidation and warehousing.",
    points: [
      "Ocean freight and container shipping",
      "Air freight for time-sensitive cargo",
      "Rail and road freight",
      "Delivery coordination to the agreed destination point",
      "Customs clearance and cargo consolidation coordinated through licensed partners",
      "Warehousing and freight forwarding arranged through partner facilities",
      "Project logistics support for oversized cargo",
    ],
    process: [
      { step: "Plan", detail: "Mode, route and timeline confirmed against your budget." },
      { step: "Consolidate", detail: "Cargo consolidated and warehoused through partner facilities where needed." },
      { step: "Move", detail: "Ocean, air, rail or road freight coordinated and tracked." },
      { step: "Clear", detail: "Customs clearance and final delivery coordinated to destination." },
    ],
  },
  {
    slug: "government-procurement",
    nav: "Government",
    title: "Government Procurement",
    short: "Tender documentation support, commercial procurement and bulk purchasing coordination.",
    icon: "shield",
    hero: "Procurement coordination for tenders and bulk supply.",
    intro:
      "Zephyr Trading supports government bodies, contractors and large corporates through the tender process, from bid documentation support to bulk fulfilment coordination.",
    points: [
      "Tender documentation and bid support",
      "Commercial and institutional procurement coordination",
      "Bulk purchasing coordination across product categories",
      "Corporate supply agreement support",
      "Compliance documentation coordinated for public sector buyers",
    ],
    process: [
      { step: "Brief", detail: "Tender requirements and compliance criteria reviewed." },
      { step: "Propose", detail: "Sourcing plan and pricing prepared for submission." },
      { step: "Fulfil", detail: "Procurement coordinated against the awarded contract scope." },
      { step: "Report", detail: "Delivery documentation and compliance reporting prepared as required." },
    ],
  },
];

const INDUSTRIES = [
  { name: "Governments", detail: "Tender documentation support and bulk supply coordination for public sector programs." },
  { name: "Contractors &amp; Construction", detail: "Materials, machinery and logistics coordination for build programs of varying scale." },
  { name: "Importers &amp; Exporters", detail: "A trade partner coordinating counterpart relationships in Asia, Africa or the Gulf." },
  { name: "Distributors &amp; Retail Chains", detail: "Bulk supply coordination with quality checks built into the process." },
  { name: "Manufacturers", detail: "Raw material and component sourcing coordinated with our supplier network." },
  { name: "NGOs &amp; Development Programs", detail: "Procurement coordination for aid and infrastructure programs." },
  { name: "Developers", detail: "Construction materials and equipment sourcing for property and infrastructure projects." },
  { name: "Agricultural Businesses", detail: "Export coordination for coffee, sesame, pulses and livestock." },
];

const FAQS = [
  {
    q: "What does Zephyr Trading actually do?",
    a: "We coordinate sourcing, procurement, quality inspection, logistics and export documentation for buyers working across the Middle East, Africa and Asia, connecting each client with suppliers, freight partners and compliance requirements suited to their specific transaction.",
  },
  {
    q: "Which countries do you operate in?",
    a: "We coordinate from Dubai (UAE), Addis Ababa (Ethiopia) and Shenzhen (China), and support trade across the Middle East, Africa, Asia and other markets depending on the transaction.",
  },
  {
    q: "Can you source products that aren't listed on your services pages?",
    a: "In many cases, yes. Submit a trade requirement with your specification and we will confirm feasibility for your particular product and destination.",
  },
  {
    q: "Do you support government and tender procurement?",
    a: "We can support tender documentation and bulk procurement requirements where the scope and compliance criteria are confirmed in advance. Availability depends on the specific tender and product category.",
  },
  {
    q: "How do you verify factories and suppliers?",
    a: "Supplier and factory verification can be coordinated through qualified local partners, including inspection and sample review where required by the client and the nature of the product.",
  },
  {
    q: "What shipping methods do you offer?",
    a: "Ocean, air, rail and road freight can be coordinated through licensed freight and customs partners, including consolidation and documentation support, depending on cargo type and destination.",
  },
  {
    q: "How do I start working with Zephyr Trading?",
    a: "Submit a trade requirement through our contact form with your product, volume, origin preference and destination. A member of our team will follow up to confirm scope and next steps.",
  },
];

const NAV_PRIMARY = [
  { label: "Home", href: "/index.html" },
  { label: "About", href: "/about.html" },
  { label: "Services", href: "/services/index.html" },
  { label: "Industries", href: "/industries.html" },
  { label: "Global Offices", href: "/offices.html" },
  { label: "Projects", href: "/projects.html" },
  { label: "Insights", href: "/insights.html" },
  { label: "Contact", href: "/contact.html" },
];

module.exports = {
  SITE, OFFICES, SERVICES, INDUSTRIES, FAQS, NAV_PRIMARY, IMAGES,
  PATHWAYS, CAPABILITY_STRIP, PROCESS_STEPS, PROCESS_DISCLAIMER, TRUST_POINTS,
  COMPANY,
};
