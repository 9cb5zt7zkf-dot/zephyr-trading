const { SITE, NAV_PRIMARY, OFFICES, COMPANY } = require("./data.js");
const { icon } = require("./icons.js");

function brandMark(){
  return `<svg class="brand-mark" viewBox="0 0 48 48" fill="none">
    <rect x="1" y="1" width="46" height="46" rx="4" stroke="#c9a227" stroke-width="1"/>
    <path d="M13 15h22l-14 18h14" stroke="#c9a227" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function head({ title, description, path, ogImage }){
  const domain = COMPANY.domain; // null until a production domain is confirmed — see company-data.js
  const canonicalTag = domain ? `<link rel="canonical" href="https://${domain}${path}">` : "";
  const ogUrlTag = domain ? `<meta property="og:url" content="https://${domain}${path}">` : "";
  const img = ogImage || "https://d8j0ntlcm91z4.cloudfront.net/user_3GPUrszhwk9uuGjfy7vy7fBwtGj/hf_20260724_145953_eb1e3897-15bc-4801-a59e-dae864667972.png";
  return `<meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  ${canonicalTag}
  <meta name="theme-color" content="#0a0a0b">
  <link rel="icon" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="%230a0a0b"/><path d="M13 15h22l-14 18h14" fill="none" stroke="%23c9a227" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>')}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  ${ogUrlTag}
  <meta property="og:image" content="${img}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${img}">
  <link rel="stylesheet" href="${relPrefix(path)}css/style.css">`;
}

function relPrefix(path){
  // path like "/index.html" or "/services/china-sourcing.html"
  const depth = path.split("/").filter(Boolean).length - 1;
  return depth > 0 ? "../".repeat(depth) : "";
}

function nav(currentPath){
  const prefix = relPrefix(currentPath);
  const items = NAV_PRIMARY.map(item => {
    const isActive = item.href === currentPath ||
      (item.href !== "/index.html" && currentPath.startsWith(item.href.replace("/index.html","")) && item.href !== "/index.html");
    const href = prefix + item.href.replace(/^\//,"");
    return `<a href="${href}"${isActive ? ' class="active"' : ''}>${item.label}</a>`;
  }).join("\n        ");

  const mobItems = NAV_PRIMARY.map(item => {
    const href = prefix + item.href.replace(/^\//,"");
    return `<li><a href="${href}">${item.label}</a></li>`;
  }).join("\n          ");

  return `<a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="container">
      <a href="${prefix}index.html" class="brand" aria-label="${SITE.name} home">
        ${brandMark()}
        <span class="brand-word">ZEPHYR TRADING</span>
      </a>
      <nav class="nav-primary" aria-label="Primary">
        ${items}
      </nav>
      <div class="nav-cta">
        <a href="${prefix}contact.html" class="btn-ghost"><span>Contact</span></a>
        <button class="nav-toggle" aria-label="Open menu">${icon("menu")}</button>
      </div>
    </div>
  </header>
  <div class="mobile-nav" aria-hidden="true">
    <div class="top-row">
      <a href="${prefix}index.html" class="brand">${brandMark()}<span class="brand-word">ZEPHYR TRADING</span></a>
      <button class="nav-toggle mobile-nav-close" aria-label="Close menu">${icon("close")}</button>
    </div>
    <ul>
      ${mobItems}
    </ul>
    <div class="mob-contact">
      <a href="${prefix}contact.html">Submit a Trade Requirement →</a>
    </div>
  </div>`;
}

function footer(currentPath){
  const prefix = relPrefix(currentPath);
  const p = (s) => prefix + s;

  const contactLines = [];
  if (COMPANY.email) contactLines.push(`<li><a href="mailto:${COMPANY.email}">${COMPANY.email}</a></li>`);
  if (COMPANY.phone) contactLines.push(`<li><a href="tel:${COMPANY.phone.replace(/\s/g,'')}">${COMPANY.phone}</a></li>`);
  if (COMPANY.whatsapp) contactLines.push(`<li><a href="https://wa.me/${COMPANY.whatsapp.replace(/[^\d]/g,'')}">WhatsApp</a></li>`);
  contactLines.push(`<li><span>${COMPANY.offices.dubai.line}</span></li>`);
  if (!COMPANY.email && !COMPANY.phone) {
    contactLines.push(`<li><a href="${p('contact.html')}">Submit a trade requirement →</a></li>`);
  }

  return `<footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="${p('index.html')}" class="brand">${brandMark()}<span class="brand-word">ZEPHYR TRADING</span></a>
          <p>${SITE.descriptionShort}</p>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="${p('about.html')}">About</a></li>
            <li><a href="${p('offices.html')}">Global Offices</a></li>
            <li><a href="${p('industries.html')}">Industries</a></li>
            <li><a href="${p('projects.html')}">Projects</a></li>
            <li><a href="${p('insights.html')}">Insights</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="${p('services/international-procurement.html')}">Procurement</a></li>
            <li><a href="${p('services/china-sourcing.html')}">China Sourcing</a></li>
            <li><a href="${p('services/cargo-logistics.html')}">Cargo &amp; Logistics</a></li>
            <li><a href="${p('services/index.html')}">All Services</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          <ul>
            ${contactLines.join("\n            ")}
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>${SITE.copyrightLine}</p>
        <p>Dubai · Addis Ababa · Shenzhen</p>
      </div>
    </div>
  </footer>
  <script src="${p('js/main.js')}"></script>`;
}

function page({ path, title, description, bodyClass, ogImage, body }){
  return `<!DOCTYPE html>
<html lang="en">
<head>
  ${head({ title, description, path, ogImage })}
</head>
<body class="${bodyClass||''}">
  ${nav(path)}
  <main id="main">
    ${body}
  </main>
  ${footer(path)}
</body>
</html>`;
}

function breadcrumb(path, items){
  // Callers already pass hrefs relative to `path`'s own directory — no extra prefixing here.
  const inner = items.map((it) => {
    if(it.href){
      return `<a href="${it.href}">${it.label}</a>`;
    }
    return `<span>${it.label}</span>`;
  }).join('<span class="sep">/</span>');
  return `<div class="breadcrumb">${inner}</div>`;
}

// Hand-built network graphic connecting the three offices — no external map asset required.
function networkGraphic(){
  return `<svg class="network-graphic" viewBox="0 0 960 420" preserveAspectRatio="xMidYMid meet">
    <g class="grid-line">
      ${Array.from({length:9}).map((_,i)=>`<line x1="${i*120}" y1="0" x2="${i*120}" y2="420"/>`).join('')}
      ${Array.from({length:5}).map((_,i)=>`<line x1="0" y1="${i*105}" x2="960" y2="${i*105}"/>`).join('')}
    </g>
    <path class="route" d="M180,200 Q420,60 700,120" />
    <path class="route" d="M700,120 Q820,220 300,300" style="animation-delay:-4s" />
    <path class="route" d="M300,300 Q120,240 180,200" style="animation-delay:-9s" />
    <path class="route" d="M700,120 Q900,80 930,180" style="animation-delay:-6s" />
    <path class="route" d="M180,200 Q60,320 130,380" style="animation-delay:-11s" />
    <g>
      <circle class="node-ring" cx="180" cy="200" r="16"/>
      <circle class="node-dot" cx="180" cy="200" r="5"/>
      <text x="196" y="196" fill="#f7f6f2" font-size="14" font-family="ui-monospace, monospace">DUBAI</text>
      <text x="196" y="212" fill="#7a786f" font-size="11" font-family="ui-monospace, monospace">UAE</text>
    </g>
    <g>
      <circle class="node-ring" cx="700" cy="120" r="16"/>
      <circle class="node-dot" cx="700" cy="120" r="5"/>
      <text x="716" y="116" fill="#f7f6f2" font-size="14" font-family="ui-monospace, monospace">SHENZHEN</text>
      <text x="716" y="132" fill="#7a786f" font-size="11" font-family="ui-monospace, monospace">SOURCING · CHINA</text>
    </g>
    <g>
      <circle class="node-ring" cx="300" cy="300" r="16"/>
      <circle class="node-dot" cx="300" cy="300" r="5"/>
      <text x="316" y="296" fill="#f7f6f2" font-size="14" font-family="ui-monospace, monospace">ADDIS ABABA</text>
      <text x="316" y="312" fill="#7a786f" font-size="11" font-family="ui-monospace, monospace">AGRI EXPORT · ETHIOPIA</text>
    </g>
  </svg>`;
}

module.exports = { page, nav, footer, head, brandMark, breadcrumb, networkGraphic, relPrefix };
