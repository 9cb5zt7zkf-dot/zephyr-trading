// Minimal hand-authored line-icon set — one consistent 1.5px stroke language, no external icon fonts/CDNs.
function svg(inner, extra){ return '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" ' + (extra||'') + '>' + inner + '</svg>'; }

const ICONS = {
  globe: svg('<circle cx="24" cy="24" r="18"/><path d="M6 24h36M24 6c6 5 9 11 9 18s-3 13-9 18M24 6c-6 5-9 11-9 18s3 13 9 18"/>'),
  factory: svg('<path d="M6 40V20l9 6V20l9 6V14l9 8V8l9 8v24H6z"/><path d="M6 40h36"/>'),
  route: svg('<circle cx="10" cy="12" r="4"/><circle cx="38" cy="36" r="4"/><path d="M10 16v8a6 6 0 0 0 6 6h4a6 6 0 0 1 6 6v0"/><path d="M34 33l4 3-4 3"/>'),
  building: svg('<rect x="12" y="6" width="20" height="36"/><rect x="34" y="18" width="8" height="24"/><path d="M17 13h3M24 13h3M17 20h3M24 20h3M17 27h3M24 27h3M17 34h3M24 34h3"/>'),
  gear: svg('<circle cx="24" cy="24" r="7"/><path d="M24 4v6M24 38v6M44 24h-6M10 24H4M37.5 10.5l-4.2 4.2M14.7 33.3l-4.2 4.2M37.5 37.5l-4.2-4.2M14.7 14.7l-4.2-4.2"/>'),
  truck: svg('<rect x="4" y="16" width="24" height="16"/><path d="M28 21h8l6 6v5h-14z"/><circle cx="13" cy="36" r="3.4"/><circle cx="35" cy="36" r="3.4"/>'),
  leaf: svg('<path d="M10 38C8 22 20 8 40 8c2 20-12 32-30 30z"/><path d="M10 38C16 26 24 18 40 8"/>'),
  seed: svg('<ellipse cx="24" cy="24" rx="10" ry="16" transform="rotate(20 24 24)"/><path d="M24 8v32" stroke-dasharray="1 5"/>'),
  sprout: svg('<path d="M24 42V22"/><path d="M24 22c0-8-6-12-14-12 0 8 6 12 14 12z"/><path d="M24 26c0-6 5-9 12-9 0 6-5 9-12 9z"/>'),
  cattle: svg('<circle cx="24" cy="26" r="10"/><path d="M14 20c-3-3-3-8 0-9M34 20c3-3 3-8 0-9M18 17l-2-6M30 17l2-6"/>'),
  ship: svg('<path d="M8 28h32l-4 10H12z"/><path d="M14 28V12h6v6M24 18v10M24 8v10"/>'),
  shield: svg('<path d="M24 4l16 6v12c0 11-7 18-16 22-9-4-16-11-16-22V10z"/><path d="M17 24l5 5 9-10"/>'),
  check: svg('<path d="M8 25l10 10 22-22"/>'),
  arrow: svg('<path d="M8 24h32M28 12l12 12-12 12"/>'),
  close: svg('<path d="M10 10l28 28M38 10L10 38"/>'),
  menu: svg('<path d="M6 14h36M6 24h36M6 34h36"/>'),
  mail: svg('<rect x="5" y="10" width="38" height="28"/><path d="M6 12l18 15L42 12"/>'),
  phone: svg('<path d="M12 6h6l3 9-5 4c2 6 6 10 12 12l4-5 9 3v6c0 3-3 5-6 4C18 36 12 30 8 15c-1-3 1-6 4-9z"/>'),
  pin: svg('<path d="M24 44s14-13 14-23a14 14 0 1 0-28 0c0 10 14 23 14 23z"/><circle cx="24" cy="21" r="5"/>'),
  plus: svg('<path d="M24 8v32M8 24h32"/>'),
  network: svg('<circle cx="10" cy="12" r="3"/><circle cx="38" cy="10" r="3"/><circle cx="24" cy="34" r="3"/><circle cx="42" cy="38" r="3"/><path d="M13 13l9 18M35 12l-9 18M27 36l12 2"/>'),
};

function icon(name, cls){
  return (ICONS[name] || ICONS.globe).replace('<svg ', '<svg class="' + (cls||'') + '" ');
}

module.exports = { icon };
