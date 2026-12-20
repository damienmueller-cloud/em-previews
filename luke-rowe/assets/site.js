
(function(){
  var KEY = document.body.getAttribute('data-bag');
  function get(){ try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch(e){ return []; } }
  function set(b){ try { localStorage.setItem(KEY, JSON.stringify(b)); } catch(e){} count(); }
  function count(){ var n = get().reduce(function(a,i){return a+i.q;},0); var el=document.getElementById('bagCount'); if(el) el.textContent=n; }
  function esc(s){ return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function chosen(){ var out=[]; Array.prototype.forEach.call(document.querySelectorAll('.optgroup'), function(g){ var on=g.querySelector('.on'); if(on) out.push(on.getAttribute('data-val')); }); return out.join(' / '); }
  function renderBag(){
    var b=get(), body=document.getElementById('drawerBody');
    if(!b.length){ body.innerHTML='<p class="muted">Your bag is empty.</p>'; return; }
    var base=document.body.getAttribute('data-base')||'';
    body.innerHTML=b.map(function(i,idx){ return '<div class="bi"><img src="'+base+esc(i.img)+'" alt=""><div><div style="font-weight:600">'+esc(i.title)+'</div><div class="small muted">'+(i.size?esc(i.size)+' · ':'')+'Qty '+i.q+'</div></div><button data-rm="'+idx+'">Remove</button></div>'; }).join('');
  }
  function openBag(){ renderBag(); document.getElementById('drawerBg').hidden=false; }
  function closeBag(){ document.getElementById('drawerBg').hidden=true; }
  function refreshImg(){
    var img=document.getElementById('pdpImg'); if(!img) return;
    var st=document.querySelector('.optgroup[data-kind="style"] .on');
    var co=document.querySelector('.optgroup[data-kind="colour"] .on');
    var pick=null;
    if(st && st.getAttribute('data-val').indexOf('S01')!==0) pick=st;
    else if(co) pick=co;
    else if(st) pick=st;
    if(pick && pick.getAttribute('data-img')) img.src=pick.getAttribute('data-img');
  }
  document.addEventListener('click', function(e){
    var t=e.target;
    if(t.closest && t.closest('#bagBtn')) openBag();
    if(t.id==='drawerClose'||t.id==='drawerClose2'||t.id==='drawerBg') closeBag();
    if(t.hasAttribute && t.hasAttribute('data-rm')){ var b=get(); b.splice(+t.getAttribute('data-rm'),1); set(b); renderBag(); }
    var o = t.closest ? t.closest('.opt, .sw') : null;
    if(o){
      var g=o.parentNode; Array.prototype.forEach.call(g.children,function(c){c.classList.remove('on');}); o.classList.add('on');
      var lab=o.parentNode.parentNode.querySelector('.swname'); if(lab) lab.textContent=o.getAttribute('data-val');
      refreshImg();
    }
    if(t.id==='addBtn'){
      var size=chosen();
      var b=get(); var h=t.getAttribute('data-handle');
      var imgEl=document.getElementById('pdpImg'); var img=imgEl?imgEl.getAttribute('src').replace(/^\.\.\//,''):t.getAttribute('data-img');
      var ex=b.filter(function(i){return i.handle===h && i.size===size;})[0];
      if(ex) ex.q++; else b.push({handle:h,title:t.getAttribute('data-title'),size:size,img:img,q:1});
      set(b); openBag();
    }
    if(t.classList && t.classList.contains('pill')){ state.cat=t.getAttribute('data-cat'); render(); }
    if(t.id==='moreBtn'){ state.limit+=48; render(); }
  });
  count();
  var grid=document.getElementById('grid');
  if(!grid) return;
  var P=window.PRODUCTS, state={cat:'All', q:'', sort:'featured', limit:48};
  var params=new URLSearchParams(location.search); if(params.get('cat')) state.cat=params.get('cat');
  var cats=['All']; P.forEach(function(p){ if(cats.indexOf(p.cat)<0) cats.push(p.cat); });
  function render(){
    document.getElementById('pills').innerHTML=cats.map(function(c){ var n=c==='All'?P.length:P.filter(function(p){return p.cat===c;}).length; return '<button class="pill'+(state.cat===c?' on':'')+'" data-cat="'+esc(c)+'">'+esc(c)+'<span>'+n+'</span></button>'; }).join('');
    var q=state.q.toLowerCase();
    var list=P.filter(function(p){ return (state.cat==='All'||p.cat===state.cat) && (!q || (p.title+' '+p.cat+' '+(p.code||'')+' '+(p.colours||[]).join(' ')).toLowerCase().indexOf(q)>=0); });
    if(state.sort==='az') list=list.slice().sort(function(a,b){return a.title.localeCompare(b.title);});
    if(state.sort==='za') list=list.slice().sort(function(a,b){return b.title.localeCompare(a.title);});
    var show=list.slice(0, state.q||state.cat!=='All'? list.length : state.limit);
    document.getElementById('meta').textContent='Showing '+show.length+' of '+list.length+' products'+(state.cat!=='All'?' in '+state.cat:'');
    grid.innerHTML=show.map(function(p){
      var sz = p.sizes.length>1 ? '<div class="sizes">'+p.sizes.map(function(s){return '<span class="ms">'+esc(s)+'</span>';}).join('')+'</div>' : '';
      var co = (p.colours&&p.colours.length) ? '<div class="colours">'+p.colours.map(function(c){return '<span>'+esc(c)+'</span>';}).join('')+'</div>' : '';
      var stl = (p.styles&&p.styles.length) ? '<div class="colours">'+p.styles.map(function(c){return '<span>'+esc(c)+'</span>';}).join('')+'</div>' : '';
      return '<article class="card"><a class="media" href="products/'+esc(p.handle)+'.html"><img src="'+esc(p.image)+'" alt="'+esc(p.title)+'" loading="lazy">'+(p.code?'<span class="code">'+esc(p.code)+'</span>':'')+'</a><div class="cb"><p class="cc">'+esc(p.cat)+'</p><h3 class="ct"><a href="products/'+esc(p.handle)+'.html">'+esc(p.title)+'</a></h3>'+co+stl+sz+'<a class="cta" href="products/'+esc(p.handle)+'.html">View product →</a></div></article>';
    }).join('') || '<p class="muted">No products match your search.</p>';
    var m=document.getElementById('moreBtn'); if(m) m.parentNode.style.display = show.length<list.length ? 'flex':'none';
  }
  document.getElementById('search').addEventListener('input', function(e){ state.q=e.target.value; render(); });
  document.getElementById('sort').addEventListener('change', function(e){ state.sort=e.target.value; render(); });
  render();
})();
