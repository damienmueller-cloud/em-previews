let CATALOGUE = [];
let state = { brand: 'all', cat: 'All', query: '', sort: 'featured' };
let bag = [];
let activeProduct = null;
let selectedSize = null;
function esc(s) { return String(s || '').replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function garmentPath(type, code) {
  if (type === 'hoodie') return '<path d="M128 112 C128 84 192 84 192 112 L238 130 L262 215 L234 224 L218 168 L218 292 L102 292 L102 168 L86 224 L58 215 L82 130 Z" fill="#1C1E23" stroke="#A88B59" stroke-width="2"/><path d="M140 112 C148 134 172 134 180 112" fill="none" stroke="#A88B59" stroke-width="1.6"/><line x1="152" y1="126" x2="152" y2="168" stroke="#D8C39E" stroke-width="1.4"/><line x1="168" y1="126" x2="168" y2="168" stroke="#D8C39E" stroke-width="1.4"/><path d="M124 234 L196 234 L204 274 L116 274 Z" fill="none" stroke="rgba(247,245,240,0.32)" stroke-width="1.3"/>';
  if (type === 'crewneck' || type === 'knitwear') {
    var fill = type === 'knitwear' ? '#2B2825' : '#1D2026';
    var ribs = type === 'knitwear' ? '<line x1="106" y1="185" x2="214" y2="185" stroke="rgba(168,139,89,0.28)" stroke-dasharray="4 4"/><line x1="106" y1="215" x2="214" y2="215" stroke="rgba(168,139,89,0.28)" stroke-dasharray="4 4"/><line x1="106" y1="245" x2="214" y2="245" stroke="rgba(168,139,89,0.28)" stroke-dasharray="4 4"/>' : '';
    return '<path d="M132 108 Q160 128 188 108 L238 128 L260 218 L232 226 L216 168 L216 290 L104 290 L104 168 L88 226 L60 218 L82 128 Z" fill="' + fill + '" stroke="#A88B59" stroke-width="2"/>' + ribs;
  }
  if (type === 'tee' || type === 'gtee') {
    var tfill = (code === 'G04' || code === 'G05') ? '#15171B' : '#F4F1EA';
    var art = type === 'gtee'
      ? '<rect x="128" y="156" width="64" height="82" fill="none" stroke="#A88B59" stroke-width="1.4"/><line x1="136" y1="178" x2="184" y2="178" stroke="#A88B59" stroke-width="1.2"/><line x1="136" y1="194" x2="184" y2="194" stroke="#A88B59" stroke-width="1.2" opacity="0.7"/><line x1="136" y1="210" x2="174" y2="210" stroke="#A88B59" stroke-width="1.2" opacity="0.5"/><text x="160" y="230" text-anchor="middle" fill="#A88B59" font-size="9" letter-spacing="2" font-family="Inter">' + esc(code) + '</text>'
      : '<text x="160" y="168" text-anchor="middle" fill="#A88B59" font-size="11" letter-spacing="3" font-family="Cormorant Garamond">LR</text>';
    return '<path d="M132 108 Q160 126 188 108 L244 134 L230 184 L212 174 L212 292 L108 292 L108 174 L90 184 L76 134 Z" fill="' + tfill + '" stroke="#111215" stroke-width="2"/>' + art;
  }
  if (type === 'bomber' || type === 'blouson' || type === 'utility' || type === 'shell' || type === 'trackjacket') {
    var extra = type === 'utility' ? '<rect x="114" y="164" width="32" height="36" fill="none" stroke="rgba(247,245,240,0.4)"/><rect x="174" y="164" width="32" height="36" fill="none" stroke="rgba(247,245,240,0.4)"/>' : (type === 'shell' ? '<path d="M132 104 C132 76 188 76 188 104" fill="none" stroke="#A88B59" stroke-width="1.8"/>' : '');
    return '<path d="M132 104 L160 116 L188 104 L240 128 L262 222 L232 230 L218 168 L218 286 L102 286 L102 168 L88 230 L58 222 L80 128 Z" fill="#181A1F" stroke="#A88B59" stroke-width="2"/><line x1="160" y1="116" x2="160" y2="286" stroke="#A88B59" stroke-width="1.6"/>' + extra;
  }
  if (type === 'tracksuit') {
    return '<path d="M136 86 L160 96 L184 86 L224 104 L240 172 L218 178 L206 136 L206 204 L114 204 L114 136 L102 178 L80 172 L96 104 Z" fill="#181A1F" stroke="#A88B59" stroke-width="1.8"/><line x1="160" y1="96" x2="160" y2="204" stroke="#A88B59" stroke-width="1.3"/><path d="M122 212 L198 212 L206 322 L172 322 L160 250 L148 322 L114 322 Z" fill="#181A1F" stroke="#A88B59" stroke-width="1.8"/>';
  }
  if (type === 'joggers' || type === 'chino' || type === 'denim') {
    var pfill = type === 'denim' ? '#232B38' : (type === 'chino' ? '#3B362E' : '#1B1D22');
    return '<path d="M114 100 L206 100 L218 308 L174 308 L160 184 L146 308 L102 308 Z" fill="' + pfill + '" stroke="#A88B59" stroke-width="2"/><line x1="114" y1="116" x2="206" y2="116" stroke="rgba(247,245,240,0.35)" stroke-width="1.2"/><line x1="160" y1="116" x2="160" y2="162" stroke="rgba(247,245,240,0.35)" stroke-width="1.2"/>';
  }
  if (type === 'sneaker' || type === 'platform') {
    var soleH = type === 'platform' ? 28 : 16;
    return '<path d="M68 232 L92 174 L132 184 L178 164 L254 206 C264 212 266 226 260 232 Z" fill="#F4F1EA" stroke="#111215" stroke-width="2"/><rect x="64" y="232" width="198" height="' + soleH + '" rx="4" fill="#111215" stroke="#A88B59" stroke-width="1.8"/><line x1="138" y1="184" x2="174" y2="204" stroke="#A88B59" stroke-width="1.8"/><line x1="150" y1="178" x2="184" y2="198" stroke="#A88B59" stroke-width="1.8"/>';
  }
  return '<rect x="100" y="120" width="120" height="160" fill="#1C1E23" stroke="#A88B59" stroke-width="2"/>';
}
function renderLrPlate(p) {
  return '<svg viewBox="0 0 320 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(p.title) + '">' +
    '<rect width="320" height="400" fill="#EAE5DB"/>' +
    '<rect x="14" y="14" width="292" height="372" fill="none" stroke="rgba(17,18,21,0.12)" stroke-width="1"/>' +
    '<text x="160" y="48" text-anchor="middle" fill="#8B7042" font-size="10" letter-spacing="3.5" font-family="Inter, sans-serif" font-weight="600">LR LONDON</text>' +
    garmentPath(p.svg_type, p.style_code) +
    '<text x="160" y="346" text-anchor="middle" fill="#111215" font-size="13" letter-spacing="2.5" font-family="Cormorant Garamond, serif" font-weight="700">' + esc(p.style_code || 'LR LONDON') + '</text>' +
    '</svg>';
}
function renderMedia(p) {
  if (p.image_url) return '<img src="' + esc(p.image_url) + '" alt="' + esc(p.title) + '" loading="lazy">';
  return renderLrPlate(p);
}
function buildCategories() {
  var seen = {}; var cats = ['All'];
  CATALOGUE.forEach(function(p){ if (!seen[p.ui_cat]) { seen[p.ui_cat] = true; cats.push(p.ui_cat); } });
  document.getElementById('catPills').innerHTML = cats.map(function(c){
    return '<button class="cat-pill' + (state.cat === c ? ' is-active' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
  }).join('');
}
function filteredProducts() {
  var list = CATALOGUE.filter(function(p){
    if (state.brand !== 'all' && p.source !== state.brand) return false;
    if (state.cat !== 'All' && p.ui_cat !== state.cat) return false;
    if (state.query) {
      var q = state.query.toLowerCase();
      var hay = (p.title + ' ' + p.style_code + ' ' + p.vendor + ' ' + p.ui_cat + ' ' + p.category + ' ' + p.short_desc).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
  if (state.sort === 'brand') list.sort(function(a,b){ return (a.source === 'lr-london' ? -1 : 1) - (b.source === 'lr-london' ? -1 : 1); });
  else if (state.sort === 'price-asc') list.sort(function(a,b){ return (a.price === null ? 999999 : a.price) - (b.price === null ? 999999 : b.price); });
  else if (state.sort === 'price-desc') list.sort(function(a,b){ return (b.price === null ? -1 : b.price) - (a.price === null ? -1 : a.price); });
  else if (state.sort === 'az') list.sort(function(a,b){ return a.title.localeCompare(b.title); });
  else list.sort(function(a,b){ return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
  return list;
}
function renderGrid() {
  var items = filteredProducts();
  document.getElementById('resultsMeta').textContent = 'Showing ' + items.length + ' of ' + CATALOGUE.length + ' products';
  var grid = document.getElementById('productGrid');
  if (!items.length) { grid.innerHTML = '<p class="muted">No products match that filter. Clear search or choose another category.</p>'; return; }
  grid.innerHTML = items.map(function(p){
    var priceHtml = p.price_placeholder
      ? ''
      : '<span class="card-price">£' + p.price.toFixed(2) + '</span>' + (p.compare_at_price ? '<span class="card-compare">£' + p.compare_at_price.toFixed(2) + '</span>' : '');
    var sizePills = p.sizes.map(function(s){ return '<span class="mini-size">' + esc(s) + '</span>'; }).join('');
    return '<article class="card" data-handle="' + esc(p.handle) + '">' +
      '<div class="card-media">' + renderMedia(p) +
      '<span class="card-badge' + (p.source === 'lr-london' ? ' is-lr' : '') + '">' + (p.source === 'lr-london' ? 'LR London' : 'Store2Door UK') + '</span>' +
      (p.style_code ? '<span class="card-code">' + esc(p.style_code) + '</span>' : '') + '</div>' +
      '<div class="card-body"><p class="card-cat">' + esc(p.ui_cat) + '</p>' +
      '<h3 class="card-title">' + esc(p.title) + '</h3>' +
      '<div class="card-price-row">' + priceHtml + '</div>' +
      '<div class="card-sizes">' + sizePills + '</div>' +
      '<div class="card-cta">' + (p.sizes.length > 1 ? 'Select Size &amp; View →' : 'View Details →') + '</div></div></article>';
  }).join('');
}
function openModal(handle) {
  var p = CATALOGUE.find(function(x){ return x.handle === handle; });
  if (!p) return;
  activeProduct = p; selectedSize = p.sizes[0];
  document.getElementById('modalMedia').innerHTML = renderMedia(p);
  document.getElementById('modalKicker').textContent = p.vendor + ' · ' + p.ui_cat + (p.style_code ? ' · ' + p.style_code : '');
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalPriceRow').innerHTML = p.price_placeholder
    ? ''
    : '<strong style="font-size:22px">£' + p.price.toFixed(2) + '</strong>' + (p.compare_at_price ? '<span class="card-compare">£' + p.compare_at_price.toFixed(2) + '</span>' : '');
  document.getElementById('modalDesc').innerHTML = p.body_html || '<p>' + esc(p.short_desc) + '</p>';
  document.getElementById('modalSizeLabel').textContent = p.sizes.length > 1 ? 'Select ' + p.option_name : 'Sizing';
  document.getElementById('modalSizeHint').textContent = p.ui_cat === 'Footwear' ? 'UK Men/Unisex Footwear Sizing' : (p.ui_cat === 'Chinos & Denim' ? 'UK Waist Inches' : (p.sizes.length > 1 ? 'Standard UK Apparel Sizing' : 'Single Standard Size'));
  document.getElementById('modalSizeGrid').innerHTML = p.sizes.map(function(s){
    return '<button type="button" class="size-btn' + (s === selectedSize ? ' is-selected' : '') + '" data-pick-size="' + esc(s) + '">' + esc(s) + '</button>';
  }).join('');
  document.getElementById('modalFootnote').textContent = '';
  document.getElementById('modalBackdrop').hidden = false;
}
function renderBag() {
  document.getElementById('bagCount').textContent = String(bag.reduce(function(n,i){ return n + i.qty; }, 0));
  var body = document.getElementById('drawerBody'); var foot = document.getElementById('drawerFoot');
  if (!bag.length) { body.innerHTML = '<p class="muted">Your bag is empty.</p>'; foot.innerHTML = ''; return; }
  body.innerHTML = bag.map(function(item, idx){
    return '<div class="bag-item"><div><strong>' + esc(item.title) + '</strong><div class="bag-item-meta">' + esc(item.vendor) + ' · Size: <strong>' + esc(item.size) + '</strong> · Qty: ' + item.qty + '</div><button class="bag-remove" data-remove-idx="' + idx + '">Remove</button></div><div>' + (item.price !== null ? '£' + (item.price * item.qty).toFixed(2) : '') + '</div></div>';
  }).join('');
  var pricedTotal = bag.reduce(function(s,i){ return s + (i.price !== null ? i.price * i.qty : 0); }, 0);
  var tbdCount = bag.filter(function(i){ return i.price === null; }).reduce(function(n,i){ return n + i.qty; }, 0);
  foot.innerHTML = '<div class="bag-total-row"><span>Subtotal</span><span>£' + pricedTotal.toFixed(2) + '</span></div>' +
    (tbdCount ? '<p class="small muted" style="margin:0 0 12px">LR London prices to be confirmed.</p>' : '') +
    '<button class="btn btn-primary btn-full" disabled style="opacity:0.65;cursor:not-allowed">Checkout not enabled in this preview</button>';
}
document.addEventListener('click', function(e){
  var card = e.target.closest('[data-handle]'); if (card) { openModal(card.getAttribute('data-handle')); return; }
  var pick = e.target.closest('[data-pick-size]'); if (pick) { selectedSize = pick.getAttribute('data-pick-size'); document.querySelectorAll('[data-pick-size]').forEach(function(b){ b.classList.toggle('is-selected', b === pick); }); return; }
  var brandTab = e.target.closest('[data-brand]'); if (brandTab) { state.brand = brandTab.getAttribute('data-brand'); document.querySelectorAll('#brandTabs .tab').forEach(function(t){ t.classList.toggle('is-active', t.getAttribute('data-brand') === state.brand); }); renderGrid(); return; }
  var catPill = e.target.closest('[data-cat]'); if (catPill) { state.cat = catPill.getAttribute('data-cat'); document.querySelectorAll('#catPills .cat-pill').forEach(function(p){ p.classList.toggle('is-active', p.getAttribute('data-cat') === state.cat); }); renderGrid(); return; }
  var jumpBrand = e.target.closest('[data-jump-brand]'); if (jumpBrand) { state.brand = jumpBrand.getAttribute('data-jump-brand'); state.cat = 'All'; document.querySelectorAll('#brandTabs .tab').forEach(function(t){ t.classList.toggle('is-active', t.getAttribute('data-brand') === state.brand); }); buildCategories(); renderGrid(); document.getElementById('catalogue').scrollIntoView({ behavior: 'smooth' }); return; }
  var jumpCat = e.target.closest('[data-jump-cat]'); if (jumpCat) { state.brand = 'all'; state.cat = jumpCat.getAttribute('data-jump-cat'); document.querySelectorAll('#brandTabs .tab').forEach(function(t){ t.classList.toggle('is-active', t.getAttribute('data-brand') === 'all'); }); buildCategories(); renderGrid(); document.getElementById('catalogue').scrollIntoView({ behavior: 'smooth' }); return; }
  var rem = e.target.closest('[data-remove-idx]'); if (rem) { bag.splice(Number(rem.getAttribute('data-remove-idx')), 1); renderBag(); return; }
});
document.getElementById('modalAddBtn').addEventListener('click', function(){
  if (!activeProduct) return;
  var existing = bag.find(function(i){ return i.handle === activeProduct.handle && i.size === selectedSize; });
  if (existing) existing.qty += 1; else bag.push({ handle: activeProduct.handle, title: activeProduct.title, vendor: activeProduct.vendor, size: selectedSize, price: activeProduct.price, qty: 1 });
  renderBag(); document.getElementById('modalBackdrop').hidden = true; document.getElementById('drawerBackdrop').hidden = false;
});
document.getElementById('modalClose').addEventListener('click', function(){ document.getElementById('modalBackdrop').hidden = true; });
document.getElementById('modalBackdrop').addEventListener('click', function(e){ if (e.target.id === 'modalBackdrop') document.getElementById('modalBackdrop').hidden = true; });
document.getElementById('bagTrigger').addEventListener('click', function(){ renderBag(); document.getElementById('drawerBackdrop').hidden = false; });
document.getElementById('drawerClose').addEventListener('click', function(){ document.getElementById('drawerBackdrop').hidden = true; });
document.getElementById('drawerBackdrop').addEventListener('click', function(e){ if (e.target.id === 'drawerBackdrop') document.getElementById('drawerBackdrop').hidden = true; });
document.getElementById('searchInput').addEventListener('input', function(e){ state.query = e.target.value.trim(); renderGrid(); });
document.getElementById('sortSelect').addEventListener('change', function(e){ state.sort = e.target.value; renderGrid(); });
fetch('catalogue.json').then(function(r){ return r.json(); }).then(function(data){ CATALOGUE = data; buildCategories(); renderGrid(); renderBag(); });