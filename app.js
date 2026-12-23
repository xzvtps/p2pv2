// ============================================================
// CATALOG LOADER
// ============================================================
let EXTRA_GAMES = {};
window.EXTRA_GAMES = EXTRA_GAMES;
const catalogReady = fetch('catalog.json')
  .then(r => r.ok ? r.json() : {})
  .then(data => { EXTRA_GAMES = data; window.EXTRA_GAMES = EXTRA_GAMES; return data; })
  .catch(e => { console.warn('catalog.json failed', e); return {}; });

const CATALOG_MASTER = new Map();
window.CATALOG_MASTER = CATALOG_MASTER;

const UGS='https://cdn.jsdelivr.net/gh/bubbls/ugs-singlefile@main/UGS-Files/';
const ULT='https://cdn.jsdelivr.net/gh/Onex558/Ultimate-games-stash-games-@main/UGS-Files/';
const URN='https://cdn.jsdelivr.net/gh/Onex558/uranium-source-@main/';
const MFF='https://cdn.jsdelivr.net/gh/Onex558/Mathisfunallfiles@main/';

// ============================================================
// YOUTUBE PLAYABLES
// ============================================================
const YOUTUBE_PLAYABLES = ["3d-bolt-master","3d-bowling","8-ball-classic","99-balls-3d","amaze","angry-birds-showdown","aquapark-io","archery-world-tour","attack-hole","ball-blast","balloon-paradise","basket-battle","basketball-frvr","bazooka-boy","bolly-beat","bottle-jump-3d","bouncemasters","bowmasters","bridge-race","build-a-queen","cannon-balls-3d","carrom-clash","chess-classic","city-smash","color-burst-3d","color-match","color-water-sort-3d","crossy-road","dan-the-man","dig-deep","draw-the-line","fashion-battle","fill-the-fridge","find-the-alien","flappy-dunk","fork-n-sausage","freekick-football","go-escape","going-balls","guess-their-answer","gym-stack","harvest-io","hide-n-seek","hill-climb-racing-lite","kitchen-bazar","magic-tiles-3","match-triple-3d","maze-speedrun","mob-control-html5","mr-racer","om-nom-run","pac-man-superfast","parking-rush","pokey-ball","pou","race-master-3d","room-sort","royal-towers-medieval-td","scooter-xtreme","slice-it-all","slime-io","soccer-dash","solar-smash","stacky-dash","state-io","stealth-master","stick-war-legacy"];
const YOUTUBE_BASE = "https://bitbucket.org/p2p-alt-public/p2p-emis/raw/main/";
function ytTitle(n){return n.replace(/[-_]+/g," ").replace(/\b\w/g,c=>c.toUpperCase())}
function ytURL(n){return YOUTUBE_BASE+n+".html"}
function fetchGame(u){
  const w=window.open('','_blank'); if(!w)return;
  fetch(u+'?v='+Date.now()).then(r=>r.text()).then(h=>{setTimeout(()=>{w.document.open();w.document.write(h);w.document.close()},50)}).catch(e=>{w.document.open();w.document.write('<html><body style="background:#111;color:#fff;font-family:sans-serif;padding:20px"><h1>Load Failed</h1><pre>'+e+'</pre></body></html>');w.document.close()})
}
function openRandomDuck(){window.open('https://duckmath.org/','_blank')}
function openRandomLink(){
  const l=["index4.svg","funsight.svg","moresight.svg","websight.svg","websightsarecool.svg","indexsight.svg","sight30.svg","2-loadsight-web.svg","web-5-gamesight.svg","3-buildsight-web.svg","web-playsight-4.svg","6-viewsight-web.svg","web-7-codesight.svg","8-fetchsight-web.svg","web-runsight-9.svg","10-shardsight-web.svg","web-1-lightsight.svg","playweb3.svg","gamesweb6.svg","seeweb7.svg","loadsight4.svg","buildweb7.svg","fetchweb8.svg","runweb5.svg","viewweb9.svg","codeweb6.svg","playsight8.svg","gamesweb9.svg","seesight4.svg","netweb4.svg","loadsight5.svg","buildsight5.svg","fetchsight2.svg","runsight2.svg","viewsight3.svg","codesight6.svg","buildweb73.svg","netweb36.svg","codesight20.svg","viewweb60.svg"];
  window.open("https://cdn.jsdelivr.net/gh/p2pwebsight/p2pwebsight@main/"+l[Math.floor(Math.random()*l.length)],'_blank')
}
function renderYoutubePlayables(f=""){
  const g=document.getElementById("youtube-grid"); if(!g)return;
  const q=f.toLowerCase().trim(); g.innerHTML="";
  for(const n of YOUTUBE_PLAYABLES){
    const t=ytTitle(n); if(q&&!t.toLowerCase().includes(q))continue;
    const c=document.createElement("div"); c.className="yt-card";
    const te=document.createElement("div"); te.className="yt-card-name"; te.textContent=t;
    const b=document.createElement("div"); b.className="yt-card-btns";
    const o=document.createElement("button"); o.textContent="Open"; o.onclick=()=>fetchGame(ytURL(n));
    const d=document.createElement("button"); d.textContent="Download"; d.onclick=()=>downloadYoutubePlayable(n);
    b.append(o,d); c.append(te,b); g.appendChild(c);
  }
}
async function downloadYoutubePlayable(n){
  try{const r=await fetch(ytURL(n)); if(!r.ok)throw new Error("HTTP "+r.status); const h=await r.text();
    const u=URL.createObjectURL(new Blob([h],{type:"text/html;charset=utf-8"}));
    const a=document.createElement("a"); a.href=u; a.download=n+".html"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(u),1000);
  }catch(e){alert("Failed to download "+n+".html")}
}
window.filterGames=function(v){
  const y=document.getElementById("youtube-container");
  if(y&&y.style.display!=="none"){renderYoutubePlayables(v);return}
  if(typeof filterLibraryGames==="function")filterLibraryGames(v)
};
renderYoutubePlayables();

// ============================================================
// CUSTOM CURSOR
// ============================================================
const dot=document.getElementById("cursorDot"),ring=document.getElementById("cursorRing");
let mouseX=0,mouseY=0,ringX=0,ringY=0;
document.addEventListener("mousemove",e=>{mouseX=e.clientX;mouseY=e.clientY;dot.style.left=mouseX+"px";dot.style.top=mouseY+"px"});
(function a(){ringX+=(mouseX-ringX)*.18;ringY+=(mouseY-ringY)*.18;ring.style.left=ringX+"px";ring.style.top=ringY+"px";requestAnimationFrame(a)})();

// ============================================================
// LIBRARY FILTER + RANGE SLIDERS
// ============================================================
function stripClPrefix(){document.querySelectorAll('#sections-container input[type="button"]').forEach(b=>{if(!b._s){b._s=1;if(b.value.startsWith('cl'))b.value=b.value.slice(2)}})}
function styleRangeSliders(r=document){r.querySelectorAll('input[type="range"]').forEach(s=>{if(s._r)return;s._r=1;const u=()=>{const mn=Number(s.min||0),mx=Number(s.max||100),v=Number(s.value||mn),p=mx>mn?((v-mn)/(mx-mn))*100:0;s.style.setProperty('--range-progress',p+'%')};s.addEventListener('input',u);s.addEventListener('change',u);u()})}
function filterLibraryGames(q){
  q=q.toLowerCase();
  document.querySelectorAll('#sections-container .letter-section').forEach(sec=>{
    let vis=0;
    sec.querySelectorAll('input[type="button"]').forEach(b=>{const m=!q||b.value.toLowerCase().includes(q);b.style.display=m?'':'none';if(m)vis++});
    sec.style.display=vis>0?'':'none';
  });
}
const secEl=document.getElementById('sections-container');
if(secEl)new MutationObserver(()=>{stripClPrefix();styleRangeSliders()}).observe(secEl,{childList:true,subtree:true});
stripClPrefix(); styleRangeSliders();

// ============================================================
// GN-MATH
// ============================================================
let gnLoaded=0,gnZones=[];
const gnCover='https://cdn.jsdelivr.net/gh/freebuisness/covers@main',gnHtml='https://cdn.jsdelivr.net/gh/freebuisness/html@main';
function renderGnRunner(z){
  const g=document.getElementById('gnrunner-grid'); if(!g)return; g.innerHTML='';
  z.forEach(o=>{
    if(!o.name||!o.url)return;
    const ex=o.url.startsWith('http'),u=ex?o.url:o.url.replace('{HTML_URL}',gnHtml).replace('{COVER_URL}',gnCover),c=o.cover?o.cover.replace('{COVER_URL}',gnCover).replace('{HTML_URL}',gnHtml):'';
    const d=document.createElement('div'); d.className='gn-card';
    d.innerHTML='<img src="'+c+'" loading="lazy" onerror="this.style.display=\'none\'"><div class="gn-card-name">'+o.name+'</div><div class="gn-card-btns"><button onclick="gnOpen(\''+u.replace(/'/g,"\\'")+'\','+ex+')">Open</button><button onclick="gnSave(\''+u.replace(/'/g,"\\'")+'\',\''+o.name.replace(/'/g,"\\'")+'\','+ex+')">Save</button></div>';
    g.appendChild(d);
    CATALOG_MASTER.set('gn:'+o.name+'|'+u, {title:o.name,url:u,img:c,source:'GN-Math'});
  });
}
function gnOpen(u,ex){if(!u)return;if(ex){window.open(u,'_blank');return}fetchGame(u)}
function gnSave(u,n,ex){
  if(!u)return; if(ex){window.open(u,'_blank');return}
  fetch(u+'?v='+Date.now()).then(r=>r.text()).then(h=>{
    const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));
    a.download=n+'.html'; document.body.appendChild(a); a.click(); a.remove();
  }).catch(()=>alert('Download failed.'));
}
function filterGnRunner(q){q=q.toLowerCase();renderGnRunner(q?gnZones.filter(z=>z.name&&z.name.toLowerCase().includes(q)):gnZones)}

// ============================================================
// DUCKMATH
// ============================================================
let dmLoaded=0,dmGames=[];
function renderDuckmath(gs){
  const g=document.getElementById('duckmath-grid'); if(!g)return; g.innerHTML='';
  gs.forEach(o=>{
    const d=document.createElement('div'); d.className='dm-card';
    const im=document.createElement('img'); im.loading='lazy';
    const thumb=o.thumb||o.thumbnail||'';
    if(thumb){ im.src=thumb; im.onerror=()=>{im.onerror=null;im.style.display='none'} }
    else { im.style.display='none' }
    const n=document.createElement('div'); n.className='dm-card-name'; n.textContent=o.name||o.id;
    const b=document.createElement('div'); b.className='dm-card-btns';
    const ob=document.createElement('button'); ob.textContent='Open'; ob.onclick=()=>dmOpen(o);
    const sb=document.createElement('button'); sb.textContent='Save'; sb.onclick=()=>dmSave(o);
    b.append(ob,sb); d.append(im,n,b); g.appendChild(d);
    if(o.url) CATALOG_MASTER.set('dm:'+o.name+'|'+o.url,{title:o.name||o.id,url:o.url,img:thumb,source:'Duckmath'});
  });
}
function dmOpen(o){
  if(!o||!o.url)return;
  const ov=document.createElement('div'); ov.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.95)';
  const f=document.createElement('iframe'); f.src=o.url; f.style.cssText='width:100%;height:100%;border:0';
  const cb=document.createElement('button'); cb.style.cssText='position:absolute;top:14px;left:14px;width:42px;height:42px;border:0;border-radius:50%;background:rgba(20,20,20,.95);color:#fff;font-size:27px;z-index:10'; cb.textContent='×'; cb.onclick=()=>ov.remove();
  ov.append(f,cb); document.body.appendChild(ov);
}
function dmSave(o){
  if(!o||!o.url)return;
  const h='<!DOCTYPE html><html><head><meta charset="UTF-8"><title>'+(o.name||o.id||'game')+'</title></head><body style="margin:0"><iframe src="'+o.url+'" style="width:100vw;height:100vh;border:0"></iframe></body></html>';
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([h],{type:'text/html'})); a.download=(o.name||o.id||'game')+'.html';
  document.body.appendChild(a); a.click(); a.remove();
}
function filterDuckmath(q){q=q.toLowerCase();renderDuckmath(q?dmGames.filter(g=>(g.name&&g.name.toLowerCase().includes(q))||(g.id&&g.id.toLowerCase().includes(q))):dmGames)}

// ============================================================
// SHARED HELPERS
// ============================================================
function fetchWithTimeout(url, ms=5000){
  return new Promise((resolve,reject)=>{
    const ac=new AbortController();
    const to=setTimeout(()=>{ac.abort();reject(new Error('timeout'))},ms);
    fetch(url,{signal:ac.signal,cache:'no-store'}).then(
      r=>{clearTimeout(to);resolve(r)},
      e=>{clearTimeout(to);reject(e)}
    );
  });
}
async function fetchWithProxies(url, ms=4000){
  const list=[url,
    'https://api.allorigins.win/raw?url='+encodeURIComponent(url),
    'https://corsproxy.io/?url='+encodeURIComponent(url),
    'https://api.codetabs.com/v1/proxy?quest='+encodeURIComponent(url)
  ];
  let lastErr=null;
  for(const u of list){
    try{const r=await fetchWithTimeout(u,ms);if(r.ok)return await r.text();lastErr=new Error('HTTP '+r.status)}catch(e){lastErr=e}
  }
  throw new Error('fetch failed'+(lastErr?': '+lastErr.message:''));
}
function looksLikeEmbed(u){return /embed|iframe|player|vidsrc|2embed|stream|\.mp4|\.m3u8|\.webm/i.test(u)}
function makeFallbackCover(title){
  const t=(title||'Game').slice(0,14);
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#c97902"/><stop offset="100%" stop-color="#ff3434"/></linearGradient></defs><rect width="300" height="300" fill="url(#g)"/><text x="150" y="160" font-family="Arial,sans-serif" font-size="28" font-weight="700" fill="#fff" text-anchor="middle">'+t.replace(/[<>&]/g,'')+'</text></svg>';
  return 'data:image/svg+xml;utf8,'+encodeURIComponent(svg);
}

// ============================================================
// GAMESAPI
// ============================================================
async function searchGamesAPI(){
  const q=(document.getElementById('gamesapiSearch')?.value||'').trim().toLowerCase();
  const st=document.getElementById('gamesapi-status'),grid=document.getElementById('gamesapi-grid');
  if(!grid)return;
  const base=(document.getElementById('gamesapiBase')?.value||'').replace(/\/+$/,'');
  grid.innerHTML=''; if(st)st.textContent='Searching games…';
  await loadFullCatalog();
  let items=Array.from(CATALOG_MASTER.values());
  if(base){
    const enc=encodeURIComponent(q);
    const routes=q?['/search?q='+enc+'&limit=100','/search?query='+enc+'&limit=100','/api/search?q='+enc,'/games?q='+enc+'&limit=100','/games?search='+enc,'/api/games?q='+enc]:['/games?limit=100','/api/games?limit=100','/games','/api/games','/list'];
    const findArr=j=>{if(Array.isArray(j))return j;if(j&&typeof j==='object'){for(const k of ['games','results','data','items','catalog','list'])if(Array.isArray(j[k]))return j[k];for(const k of Object.keys(j))if(Array.isArray(j[k]))return j[k]}return null};
    for(const p of routes){try{const r=await fetchWithTimeout(base+p,5000);if(!r.ok)continue;const j=await r.json();const a=findArr(j);if(a&&a.length){a.forEach(x=>{const t=x.title||x.name||x.gameName||x.titleName||x.slug||'';let u=x.url||x.embed||x.iframe||x.link||x.src||x.path||x.file||x.playUrl||x.gameUrl||'';if(u&&!/^(https?:|data:|blob:|\/\/)/i.test(u)){try{u=new URL(u,base+'/').href}catch(e){}}if(t&&u)items.push({title:t,url:u,img:x.thumbnail||x.thumb||x.image||x.cover||'',source:'GamesAPI'})});break}}catch(e){}}
  }
  if(q) items=items.filter(x=>(x.title||'').toLowerCase().includes(q)||(x.source||'').toLowerCase().includes(q));
  const total=items.length;
  if(!total){if(st)st.textContent='No games found.';return}
  if(st)st.textContent=total.toLocaleString()+' games found'+(q?' for "'+q+'"':'')+' — showing first 150';
  renderCatalogGrid(grid, items, 0, 150);
  if(total>150){
    const btn=document.createElement('button'); btn.className='load-more-btn'; btn.textContent='Load 150 more ('+(total-150)+' remaining)';
    let shown=150;
    btn.onclick=()=>{const next=Math.min(total,shown+150);renderCatalogGrid(grid,items,shown,next);shown=next;if(shown>=total)btn.remove();else btn.textContent='Load 150 more ('+(total-shown)+' remaining)'};
    grid.parentNode.insertBefore(btn, grid.nextSibling);
  }
}
function renderCatalogGrid(grid, items, start, end){
  for(let i=start;i<end&&i<items.length;i++){
    const it=items[i];
    const c=document.createElement('div'); c.className='extra-game-card';
    const im=document.createElement('img'); im.loading='lazy';
    im.src=it.img||makeFallbackCover(it.title);
    im.onerror=()=>{im.onerror=null;im.src=makeFallbackCover(it.title)};
    const nm=document.createElement('div'); nm.className='extra-game-name'; nm.textContent=it.title;
    const src=document.createElement('div'); src.className='extra-game-name'; src.style.color='#999'; src.style.fontSize='10px'; src.textContent=it.source||'Catalog';
    const bt=document.createElement('div'); bt.className='extra-game-btns';
    const ob=document.createElement('button'); ob.textContent='Open'; ob.onclick=()=>fetchGame(it.url);
    const tb=document.createElement('button'); tb.textContent='Tab'; tb.onclick=()=>window.open(it.url,'_blank');
    const sb=document.createElement('button'); sb.textContent='Save'; sb.onclick=()=>{fetch(it.url+'?v='+Date.now()).then(r=>r.text()).then(h=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=(it.title||'game').replace(/[^\w\-]+/g,'_')+'.html';document.body.appendChild(a);a.click();a.remove()}).catch(()=>alert('Download failed (CORS).'))};
    bt.append(ob,tb,sb); c.append(im,nm,src,bt); grid.appendChild(c);
  }
}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&document.activeElement&&document.activeElement.id==='gamesapiSearch')searchGamesAPI()});

// ============================================================
// MOVIES (multi-provider embed fallback + anime filter)
// ============================================================
const MOVIE_BANNED_WORDS = ['sexy','porn','gore','hot','naked','nude'];
const MOVIE_BANNED_RE = new RegExp('\\b(' + MOVIE_BANNED_WORDS.join('|') + ')\\b','i');
function movieContainsBanned(text){ return MOVIE_BANNED_RE.test(String(text || '')); }

const ANIME_GENRES = new Set(['animation','anime','animated','cartoon']);
const ANIME_KEYWORDS = /\b(anime|shounen|shonen|shoujo|shojo|isekai|ova|ona|manga|studio ghibli|ghibli|toei|madhouse|ufotable|bones|trigger|kyoto animation|mappa|wit studio|jujutsu|naruto|one piece|bleach|dragon ball|attack on titan|demon slayer|kimetsu|my hero academia|boku no hero|fullmetal alchemist|death note|sword art online|re:zero|tokyo ghoul|chainsaw man|spy x family|jjk|frieren|solo leveling|dandadan|hunter x hunter|hxh|fairy tail|black clover|seven deadly sins|blue lock|haikyuu|kuroko|pokemon|pokémon|digimon|yugioh|yu-gi-oh|sailor moon|saint seiya|gundam|evangelion|neon genesis|code geass|steins;gate|steins gate|cowboy bebop|trigun|samurai champloo|violet evergarden|clannad|toradora|konosuba|overlord|reincarnated|made in abyss|promised neverland|dr stone|fire force|assassination classroom|akame ga kill|parasyte|erased|mob psycho|one punch man|opm|vinland saga|berserk|jojo|bizarre adventure|dragon quest|fate\/|fate stay|fate zero|monogatari|saga of tanya|goblin slayer|no game no life|angel beats|your name|kimi no na wa|spirited away|totoro|howl|princess mononoke|chihiro|kiki|ponyo|porco rosso|castle in the sky|grave of the fireflies|suzume|weathering with you|a silent voice|i want to eat your pancreas|garden of words|perfect blue|akira|ghost in the shell|paprika|redline|time of eve)\b/i;

function isAnimeItem(it){
  const genres = String(it.genre || '').toLowerCase();
  for(const g of ANIME_GENRES){ if(genres.includes(g)) return true; }
  const title = String(it.title || '');
  if(ANIME_KEYWORDS.test(title)) return true;
  const origin = String(it.country || it.origin || it.original_language || '').toLowerCase();
  if(origin === 'jp' || origin === 'japan' || origin === 'ja' || origin === 'japanese') return true;
  return false;
}

function openEmbed(url, sources, startIdx){
  const list = (Array.isArray(sources) && sources.length) ? sources : [{name:'Embed', url}];
  let idx = Math.max(0, Math.min(Number(startIdx)||0, list.length - 1));
  const ov = document.createElement('div');
  ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000';
  const cb = document.createElement('button');
  cb.type = 'button';
  cb.style.cssText = 'position:absolute;top:14px;left:14px;width:42px;height:42px;border:0;border-radius:50%;background:rgba(20,20,20,.95);color:#fff;font-size:27px;z-index:100001;cursor:pointer';
  cb.textContent = '×'; cb.onclick = () => ov.remove();

  const loading = document.createElement('div');
  loading.textContent = 'Loading embed…';
  loading.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:#e86a10;font-family:Oxanium,sans-serif;font-size:16px;z-index:100000;pointer-events:none';

  const f = document.createElement('iframe');
  f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;background:#000';
  f.setAttribute('allowfullscreen','');
  f.setAttribute('allow','autoplay; fullscreen; encrypted-media; picture-in-picture; clipboard-write; geolocation');
  f.setAttribute('frameborder','0');
  f.setAttribute('referrerpolicy','origin');

  const bar = document.createElement('div');
  bar.style.cssText = 'position:absolute;bottom:0;left:0;right:0;padding:8px 14px;background:rgba(0,0,0,.92);display:flex;justify-content:space-between;align-items:center;z-index:100001;font-family:Oxanium,sans-serif;font-size:12px;color:#aaa;gap:10px;flex-wrap:wrap';

  const left = document.createElement('div');
  left.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap';
  const label = document.createElement('span');
  const msg = document.createElement('span');
  msg.style.cssText = 'color:#777;font-size:11px';
  msg.textContent = 'If black, hit Next source or Open in new tab.';

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button'; prevBtn.textContent = '◀ Prev';
  prevBtn.style.cssText = 'background:transparent;border:1px solid #7a4a00;color:#ff9a3d;padding:4px 8px;border-radius:2px;font-family:Oxanium,sans-serif;font-size:11px;cursor:pointer';
  const nextBtn = document.createElement('button');
  nextBtn.type = 'button'; nextBtn.textContent = 'Next ▶';
  nextBtn.style.cssText = prevBtn.style.cssText;

  const tab = document.createElement('a');
  tab.target = '_blank'; tab.rel = 'noopener';
  tab.textContent = 'Open in new tab ↗';
  tab.style.cssText = 'color:#e86a10;text-decoration:none;font-weight:700;white-space:nowrap';

  function apply(){
    const item = list[idx];
    label.textContent = list.length > 1 ? ('Source ' + (idx+1) + '/' + list.length + ': ' + (item.name||'embed')) : '';
    label.style.cssText = 'color:#ff9a3d;font-weight:700;white-space:nowrap';
    tab.href = item.url;
    loading.style.display = 'block';
    loading.textContent = 'Loading ' + (item.name || 'embed') + '…';
    f.src = item.url;
    prevBtn.style.display = idx > 0 ? '' : 'none';
    nextBtn.style.display = idx < list.length - 1 ? '' : 'none';
  }

  prevBtn.onclick = () => { if(idx > 0){ idx--; apply(); } };
  nextBtn.onclick = () => { if(idx < list.length - 1){ idx++; apply(); } };

  f.addEventListener('load', () => { loading.style.display = 'none'; });

  left.append(label, prevBtn, nextBtn, msg);
  bar.append(left, tab);
  ov.append(f, loading, cb, bar);
  document.body.appendChild(ov);
  apply();

  setTimeout(() => {
    if(loading.style.display !== 'none'){
      loading.textContent = 'Still loading… if black, hit Next source or Open in new tab.';
    }
  }, 8000);
}

function buildMovieSources(opts){
  const isTV = !!opts.isTV;
  const s = Math.max(1, Number(opts.season) || 1);
  const e = Math.max(1, Number(opts.episode) || 1);
  let tmdb = String(opts.tmdb || '').trim();
  let imdb = String(opts.imdb || '').trim();
  if(!/^\d+$/.test(tmdb)) tmdb = '';
  if(!/^tt\d+$/.test(imdb)) imdb = '';
  const id = tmdb || imdb;
  if(!id) return [];
  const url = isTV
    ? 'https://vidlink.pro/tv/' + id + '/' + s + '/' + e
    : 'https://vidlink.pro/movie/' + id;
  return [{ name: 'VidLink', url }];
}

  if(tmdb){
    add('embed.su', 'https://embed.su/embed/' + (isTV ? 'tv/' + tmdb + '/' + s + '/' + e : 'movie/' + tmdb));
    add('vidsrc.to', 'https://vidsrc.to/embed/' + (isTV ? 'tv/' + tmdb + '/' + s + '/' + e : 'movie/' + tmdb));
    add('vidlink.pro', 'https://vidlink.pro/' + (isTV ? 'tv/' + tmdb + '/' + s + '/' + e : 'movie/' + tmdb));
    add('autoembed', 'https://player.autoembed.cc/embed/' + (isTV ? 'tv/' + tmdb + '/' + s + '/' + e : 'movie/' + tmdb));
    add('2embed', isTV ? 'https://www.2embed.cc/embedtv/' + tmdb + '&s=' + s + '&e=' + e : 'https://www.2embed.cc/embed/' + tmdb);
    add('vidsrc.xyz', 'https://vidsrc.xyz/embed/' + (isTV ? 'tv?tmdb=' + tmdb + '&season=' + s + '&episode=' + e : 'movie?tmdb=' + tmdb));
    add('moviesapi', isTV ? 'https://moviesapi.club/tv/' + tmdb + '-' + s + '-' + e : 'https://moviesapi.club/movie/' + tmdb);
  }
  if(imdb){
    add('vidsrc.me', 'https://vidsrc.me/embed/' + (isTV ? 'tv?imdb=' + imdb + '&season=' + s + '&episode=' + e : 'movie?imdb=' + imdb));
    add('vidsrc.xyz (imdb)', 'https://vidsrc.xyz/embed/' + (isTV ? 'tv?imdb=' + imdb + '&season=' + s + '&episode=' + e : 'movie?imdb=' + imdb));
    add('vidsrc.to (imdb)', 'https://vidsrc.to/embed/' + (isTV ? 'tv?imdb=' + imdb + '&season=' + s + '&episode=' + e : 'movie?imdb=' + imdb));
    add('multiembed', 'https://multiembed.mov/?video_id=' + imdb + (isTV ? '&s=' + s + '&e=' + e : ''));
    add('2embed (imdb)', isTV ? 'https://www.2embed.cc/embedtv/' + imdb + '&s=' + s + '&e=' + e : 'https://www.2embed.cc/embed/' + imdb);
  }
  return out;
}

function isImdbId(v){return /^tt\d+$/.test(String(v||'').trim())}
function isNumericId(v){return /^\d+$/.test(String(v||'').trim())}

async function resolveImdbId(title, year, isTV){
  const rawTitle = String(title||'').trim();
  if(rawTitle.length < 2) return '';
  const q = encodeURIComponent((rawTitle + (year ? ' ' + year : '')).trim());
  const url = 'https://v3.sg.media-imdb.com/suggestion/x/' + q + '.json';
  const pick = (arr) => {
    if(!Array.isArray(arr)) return '';
    const cands = arr.filter(x => x && x.id && /^tt\d+$/.test(x.id));
    if(!cands.length) return '';
    const tvish = x => /tvSeries|tvMiniSeries|tvMovie|tvSpecial/i.test(x.qid || '');
    const want = isTV ? cands.find(tvish) : cands.find(x => !tvish(x));
    return (want || cands[0]).id;
  };
  try{ const r = await fetchWithTimeout(url, 5000); if(r.ok){ const j = await r.json(); const id = pick(j.d); if(id) return id; } }catch(e){}
  try{ const txt = await fetchWithProxies(url, 4000); const id = pick((JSON.parse(txt)||{}).d); if(id) return id; }catch(e){}
  return '';
}

async function playMovie(it){
  const st = document.getElementById('movie-status');
  const set = t => { if(st) st.textContent = t; };
  if(movieContainsBanned(it.title)){ set('That title is blocked.'); return; }
  const isTV = /tv|series|show|episode/i.test(it.type||'') || !!it.season || !!it.episode;
  let id = (it.imdb || it.tmdb || it.id || '').trim();
  let tmdb = isNumericId(id) ? id : (isNumericId(it.tmdb) ? String(it.tmdb) : '');
  let imdb = isImdbId(id) ? id : (isImdbId(it.imdb) ? String(it.imdb) : '');

  if(!tmdb && !imdb){
    set('Resolving id for "' + it.title + '"…');
    imdb = await resolveImdbId(it.title, it.year, isTV);
  }
  if(!tmdb && !imdb){
    set('No TMDB/IMDb id found for "' + it.title + '" — paste the id in the field above and hit Play.');
    return;
  }
  const sources = buildMovieSources({ isTV, tmdb, imdb, season: it.season, episode: it.episode });
  if(!sources.length){ set('No embed sources available for "' + it.title + '".'); return; }
  set('Opening ' + sources[0].name + ' — ' + (isTV ? 'TV ' : 'Movie ') + (tmdb || imdb));
  openEmbed(sources[0].url, sources, 0);
}

function playFromId(){
  const st = document.getElementById('movie-status');
  const set = t => { if(st) st.textContent = t; };
  const id = (document.getElementById('movieId')?.value || '').trim();
  const type = document.getElementById('movieIdType')?.value || 'movie';
  if(!id){ set('Paste a TMDB or IMDb id (tt1234567 / 550) first.'); return; }
  if(movieContainsBanned(id)){ set('That id is blocked.'); return; }
  if(!isImdbId(id) && !isNumericId(id)){ set('That is not a TMDB or IMDb id.'); return; }
  const s = document.getElementById('movieSeason')?.value || 1;
  const e = document.getElementById('movieEpisode')?.value || 1;
  const isTV = type === 'tv';
  const sources = buildMovieSources({ isTV, tmdb: isNumericId(id) ? id : '', imdb: isImdbId(id) ? id : '', season: s, episode: e });
  if(!sources.length){ set('No sources for that id.'); return; }
  set('Opening ' + sources[0].name + ' — ' + (isTV ? 'TV ' : 'Movie ') + id);
  openEmbed(sources[0].url, sources, 0);
}

async function searchMovies(){
  const q=(document.getElementById('movieSearch')?.value||'').trim();
  const st=document.getElementById('movie-status'),grid=document.getElementById('movie-grid');
  if(!grid)return;
  if(!q){if(st)st.textContent='Enter a movie or show title.';return}
  if(movieContainsBanned(q)){ if(st) st.textContent = 'That search term is blocked.'; return; }
  const mode=document.getElementById('movieType')?.value||'all';
  grid.innerHTML=''; if(st)st.textContent='Searching…';
  const norm=x=>{
    const imdb=x.imdb_id||x.imdbId||x.imdb||(x.id&&/^tt\d+/.test(String(x.id))?x.id:'');
    const tmdb=x.tmdb_id||x.tmdbId||x.tmdb||(x.id&&/^\d+$/.test(String(x.id))?x.id:'');
    return {
      id:String(x.id||''),
      title:x.title||x.name||x.original_title||x.original_name||'',
      year:String(x.release_date||x.first_air_date||x.year||x.releaseDate||'').slice(0,4),
      img:x.poster||x.poster_path||x.image||x.posterPath||x.thumbnail||'',
      genre:Array.isArray(x.genres)?x.genres.map(g=>typeof g==='string'?g:g.name).join(', '):(x.genre||''),
      trailer:x.trailer||x.preview||x.previewUrl||'',
      link:x.url||x.link||x.trackViewUrl||x.external_url||'',
      tmdb:String(tmdb||''), imdb:String(imdb||''), embed:x.embed||'', src:x.src||'',
      season:x.season||x.season_number||x.s||'',
      episode:x.episode||x.episode_number||x.e||'',
      type:x.type||x.media_type||x.mediaType||'',
      country:x.country||(x.origin_country&&x.origin_country[0])||x.original_language||'',
      original_language:x.original_language||x.originalLanguage||''
    };
  };
  try{
    let items=[];
    if(mode==='movie'||mode==='all'){
      try{
        const r=await fetchWithTimeout('https://itunes.apple.com/search?term='+encodeURIComponent(q)+'&media=movie&entity=movie&limit=48',7000);
        const d=await r.json();
        items=items.concat((d.results||[]).map(x=>norm({ title:x.trackName, releaseDate:x.releaseDate, poster:(x.artworkUrl100||'').replace('100x100','300x300'), genre:x.primaryGenreName, preview:x.previewUrl, url:x.trackViewUrl, country:x.country, type:'movie' })));
      }catch(e){}
    }
    if(mode==='tv'||mode==='all'){
      try{
        const r=await fetchWithTimeout('https://api.tvmaze.com/search/shows?q='+encodeURIComponent(q),7000);
        const d=await r.json();
        items=items.concat((d||[]).map(x=>{ const s=x.show||{}; return norm({ title:s.name, first_air_date:s.premiered, image:(s.image&&s.image.medium)||'', genres:s.genres||[], preview:s.officialSite, url:s.url, imdb:(s.externals&&s.externals.imdb)||'', country:(s.network&&s.network.country&&s.network.country.code)||'', type:'tv' }); }));
      }catch(e){}
    }
    if(!items.length){if(st)st.textContent='No results.';return}
    items = items.filter(it => !movieContainsBanned(it.title));
    items = items.filter(it => !isAnimeItem(it));
    if(!items.length){ if(st) st.textContent = 'No results.'; return; }
    if(st)st.textContent=items.length+' results — Play opens with source switcher';
    items.forEach(it=>{
      if(!it.title)return;
      const c=document.createElement('div'); c.className='extra-game-card';
      const im=document.createElement('img'); im.loading='lazy';
      im.src=it.img||makeFallbackCover(it.title);
      im.onerror=()=>{im.onerror=null;im.src=makeFallbackCover(it.title)};
      const nm=document.createElement('div'); nm.className='extra-game-name'; nm.textContent=it.title;
      const meta=document.createElement('div'); meta.className='extra-game-name';
      meta.style.cssText='color:#999;font-size:10px';
      meta.textContent=(it.year||'')+(it.genre?' · '+it.genre:'');
      const bt=document.createElement('div'); bt.className='extra-game-btns';
      const pb=document.createElement('button'); pb.textContent='Play';
      pb.onclick=()=>playMovie(it); bt.appendChild(pb);
      if(it.trailer){ const tb=document.createElement('button'); tb.textContent='Trailer'; tb.onclick=()=>openEmbed(it.trailer); bt.appendChild(tb); }
      if(it.link){ const ib=document.createElement('button'); ib.textContent='Info'; ib.onclick=()=>window.open(it.link,'_blank'); bt.appendChild(ib); }
      c.append(im,nm,meta,bt); grid.appendChild(c);
    });
  }catch(e){if(st)st.textContent='Search failed: '+e.message}
}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&document.activeElement&&document.activeElement.id==='movieSearch')searchMovies()});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&document.activeElement&&document.activeElement.id==='movieId')playFromId()});

// ============================================================
// EAGLERCRAFT CLOAK
// ============================================================
async function openEaglerCloak(url){
  const status=document.getElementById('eagler-status');
  const set=t=>{if(status)status.textContent=t};
  const win=window.open('about:blank','_blank');
  if(!win){set('Popup blocked — allow popups and tap again.');return}
  set('Loading Eaglercraft…');
  const mirrors=['https://bitbucket.org/p2p-alt-public/p2p-emis/raw/main/novix2.html','https://bitbucket.org/p2p-alt-public/p2p-emis/raw/main/eaglercraft.html','https://bitbucket.org/p2p-alt-public/p2p-emis/raw/main/eaglercraft','https://bitbucket.org/p2p-alt-public/p2p-emis/raw/main/mc'];
  for(const m of mirrors){
    try{const r=await fetchWithTimeout(m+'?v='+Date.now(),6000);if(!r.ok)continue;const h=await r.text();if(!h||h.length<200)continue;win.document.open();win.document.write(h);win.document.close();set('Eaglercraft opened cloaked.');return}catch(e){}
  }
  const proxies=[u=>'https://api.allorigins.win/raw?url='+encodeURIComponent(u),u=>'https://corsproxy.io/?url='+encodeURIComponent(u),u=>'https://api.codetabs.com/v1/proxy?quest='+encodeURIComponent(u),u=>u];
  for(const wrap of proxies){
    try{const r=await fetchWithTimeout(wrap(url),5000);if(!r.ok)continue;let h=await r.text();if(!/<html[\s>]/i.test(h))continue;h=h.replace(/<head([^>]*)>/i,'<head$1><base href="https://eaglercraft.com/">');win.document.open();win.document.write(h);win.document.close();set('Eaglercraft opened cloaked (proxy).');return}catch(e){}
  }
  set('Cloak failed — opening direct.'); win.location.href=url;
}

// ============================================================
// UI / TAB SWITCHING
// ============================================================
function switchDB(db,t){
  document.querySelectorAll('.db-tab').forEach(x=>x.classList.remove('active')); t.classList.add('active');
  const ids=['youtube-container','sections-container','gameSearchWrap','gnrunner-container','duckmath-container','movies-container','gamesapi-container','extraSourcePanels','eaglercraft-container'];
  ids.forEach(id=>{const e=document.getElementById(id);if(e)e.style.display='none'});
  if(db==='youtube'){document.getElementById('youtube-container').style.display='block';document.getElementById('gameSearchWrap').style.display='block';renderYoutubePlayables()}
  else if(db==='bubbls'){document.getElementById('sections-container').style.display='';document.getElementById('gameSearchWrap').style.display=''}
  else if(db==='gnrunner'){document.getElementById('gnrunner-container').style.display='block';if(!gnLoaded){gnLoaded=1;document.getElementById('gnrunner-loading').style.display='block';fetch('https://cdn.jsdelivr.net/gh/freebuisness/assets@main/zones.json?t='+Date.now()).then(r=>r.json()).then(d=>{gnZones=d;document.getElementById('gnrunner-loading').style.display='none';renderGnRunner(gnZones);d.forEach(o=>{if(o.name&&o.url){const ex=o.url.startsWith('http'),u=ex?o.url:o.url.replace('{HTML_URL}',gnHtml).replace('{COVER_URL}',gnCover);CATALOG_MASTER.set('gn:'+o.name+'|'+u,{title:o.name,url:u,img:o.cover?o.cover.replace('{COVER_URL}',gnCover).replace('{HTML_URL}',gnHtml):'',source:'GN-Math'})}})})}}
  else if(db==='duckmath'){document.getElementById('duckmath-container').style.display='block';if(!dmLoaded){dmLoaded=1;document.getElementById('duckmath-loading').style.display='block';fetch('https://bitbucket.org/p2p-alt-public/p2p-emis/raw/main/gameloader').then(r=>r.text()).then(c=>{const s=document.createElement('script');s.textContent=c;document.body.appendChild(s);setTimeout(()=>{if(window.GameLoader&&Array.isArray(window.GameLoader.games)){dmGames=window.GameLoader.games;document.getElementById('duckmath-loading').style.display='none';renderDuckmath(dmGames)}},100)})}}
  else if(db==='movies'){document.getElementById('movies-container').style.display='block'}
  else if(db==='gamesapi'){document.getElementById('gamesapi-container').style.display='block'; if(!document.getElementById('gamesapi-grid').children.length) searchGamesAPI();}
  else if(db==='eaglercraft'){document.getElementById('eaglercraft-container').style.display='block'}
  else{document.getElementById('extraSourcePanels').style.display='block';activateExtra(db)}
}
let menuOpen=0;
function toggleArea(){menuOpen=!menuOpen;document.getElementById('hiddenArea').style.display=menuOpen?'block':'none';if(menuOpen)attachButtonListeners()}
function toggleDark(){document.body.classList.toggle('dark');document.getElementById('darkToggle').textContent=document.body.classList.contains('dark')?'☀️':'🌙'}
function attachButtonListeners(){
  document.querySelectorAll('.red-button').forEach(b=>{
    if(b._l)return; b._l=1;
    b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--gx',((e.clientX-r.left)/r.width*100)+'%');b.style.setProperty('--gy',((e.clientY-r.top)/r.height*100)+'%');b.style.setProperty('--rx',((0.5-(e.clientY-r.top)/r.height)*12)+'deg');b.style.setProperty('--ry',(((e.clientX-r.left)/r.width-0.5)*12)+'deg')});
  });
}
const hdr=document.querySelector('.fixed-header');
if(hdr)hdr.addEventListener('pointermove',e=>{const r=hdr.getBoundingClientRect();hdr.style.setProperty('--gx',((e.clientX-r.left)/r.width*100)+'%');hdr.style.setProperty('--gy',((e.clientY-r.top)/r.height*100)+'%')});
attachButtonListeners();

// ============================================================
// MINECRAFT LAUNCHER
// ============================================================
function launchMinecraft(){
  var u='https://bitbucket.org/p2p-alt-public/p2p-emis/raw/main/novix2.html';
  if(location.protocol==='file:'){var w=window.open('about:blank','_blank');if(!w)return;fetch(u+'?v='+Date.now()).then(r=>r.text()).then(h=>{w.document.open();w.document.write(h);w.document.close()});return}
  alert('Minecraft will be downloaded as a small launcher file.');
  var l=['<!doctype html><html><head><meta charset="utf-8"><title>Minecraft Loader</title></head><body><script>','var GAME_URL='+JSON.stringify(u)+';','fetch(GAME_URL+"?v="+Date.now()).then(r=>r.text()).then(h=>{document.open();document.write(h);document.close()});','<'+'/script></body></html>'].join('\n');
  var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([l],{type:'text/html'})); a.download='Minecraft-Loader.html'; document.body.appendChild(a); a.click(); a.remove();
}

// ============================================================
// EXTRA CATALOG
// ============================================================
function prettifyName(file){
  let s=file.split('/').pop().replace(/\.html?$/i,'');
  s=s.replace(/^cl/i,'').replace(/[-_]+/g,' ').replace(/([a-z])([A-Z])/g,'$1 $2').trim();
  return s.replace(/\b\w/g,c=>c.toUpperCase());
}
async function fetchJsDlvTree(repoBranch){
  try{
    const r=await fetch('https://data.jsdelivr.com/v1/packages/gh/'+repoBranch+'?structure=flat',{cache:'no-store'});
    if(!r.ok)return [];
    const j=await r.json();
    return (j.files||[]).map(f=>f.name).filter(n=>/\.html?$/i.test(n));
  }catch(e){return []}
}

let fullCatalogPromise=null;
function loadFullCatalog(){
  if(fullCatalogPromise)return fullCatalogPromise;
  fullCatalogPromise=(async()=>{
    await catalogReady;
    for(const k of Object.keys(EXTRA_GAMES)){
      EXTRA_GAMES[k].forEach(g=>{if(g.name&&g.url)CATALOG_MASTER.set(g.url,{title:g.name,url:g.url,img:g.cover||'',source:k})});
    }
    try{
      const raw='https://bitbucket.org/p2p-alt-public/p2p-emis/raw/main/GameWebSight';
      const txt=await fetchWithProxies(raw);
      const m=/EXTRA_GAMES\s*=\s*\{/.exec(txt);
      if(m){
        const start=m.index+m[0].length-1;let depth=0,inStr=false,quote='',esc=false,end=-1;
        for(let i=start;i<txt.length;i++){
          const ch=txt[i];
          if(inStr){if(esc){esc=false;continue}if(ch==='\\'){esc=true;continue}if(ch===quote)inStr=false;continue}
          if(ch==='"'||ch==="'"||ch==='`'){inStr=true;quote=ch;continue}
          if(ch==='{')depth++;else if(ch==='}'){depth--;if(depth===0){end=i+1;break}}
        }
        if(end>0){
          const rem=new Function('return ('+txt.slice(start,end)+')')();
          for(const k of Object.keys(rem)){
            if(Array.isArray(rem[k])){
              rem[k].forEach(g=>{if(g&&g.url){if(!EXTRA_GAMES[k])EXTRA_GAMES[k]=[];const seen=new Set(EXTRA_GAMES[k].map(x=>x.url));if(!seen.has(g.url)){EXTRA_GAMES[k].push({name:g.name||prettifyName(g.url),cover:g.cover||'',url:g.url});seen.add(g.url)}CATALOG_MASTER.set(g.url,{title:g.name||prettifyName(g.url),url:g.url,img:g.cover||'',source:k})}});
            }
          }
        }
      }
    }catch(e){}
    const repos=[
      {repo:'bubbls/ugs-singlefile@main',base:'https://cdn.jsdelivr.net/gh/bubbls/ugs-singlefile@main',targets:['noah','classplay','ubg','seraph','elite','ckv'],src:'UGS'},
      {repo:'Onex558/Ultimate-games-stash-games-@main',base:'https://cdn.jsdelivr.net/gh/Onex558/Ultimate-games-stash-games-@main',targets:['nebula','elite','ckv','ubg','seraph'],src:'Ultimate'},
      {repo:'Onex558/uranium-source-@main',base:'https://cdn.jsdelivr.net/gh/Onex558/uranium-source-@main',targets:['axiom','seraph'],src:'Axiom'},
      {repo:'Onex558/Mathisfunallfiles@main',base:'https://cdn.jsdelivr.net/gh/Onex558/Mathisfunallfiles@main',targets:['axiom','classplay','ckv'],src:'MathFun'},
      {repo:'Onex558/retro-games-@main',base:'https://cdn.jsdelivr.net/gh/Onex558/retro-games-@main',targets:['ubg','ckv','axiom'],src:'Retro'},
      {repo:'freebuisness/html@main',base:'https://cdn.jsdelivr.net/gh/freebuisness/html@main',targets:['nebula','elite','noah','ckv'],src:'GN-Math'}
    ];
    const trees=await Promise.all(repos.map(r=>fetchJsDlvTree(r.repo)));
    trees.forEach((files,idx)=>{
      const r=repos[idx];
      files.forEach(path=>{
        if(/index\.html?$/i.test(path)||/404\.html?$/i.test(path))return;
        const url=r.base+path;
        const name=prettifyName(path);
        const g={name,cover:'',url};
        const entry={title:name,url,img:'',source:r.src};
        CATALOG_MASTER.set(url,entry);
        r.targets.forEach(t=>{
          if(!EXTRA_GAMES[t])EXTRA_GAMES[t]=[];
          if(!EXTRA_GAMES[t].some(x=>x.url===url))EXTRA_GAMES[t].push(g);
        });
      });
    });
    const allMaster=Array.from(CATALOG_MASTER.values());
    for(const k of ['axiom','noah','nebula','classplay','ubg','seraph','elite','ckv']){
      if(!EXTRA_GAMES[k])EXTRA_GAMES[k]=[];
      const seen=new Set(EXTRA_GAMES[k].map(x=>x.url));
      allMaster.forEach(m=>{
        if(!seen.has(m.url)){
          EXTRA_GAMES[k].push({name:m.title,cover:m.img,url:m.url});
          seen.add(m.url);
        }
      });
    }
    const active=document.querySelector('.extra-source-panel.active');
    if(active){
      const db=active.dataset.panel;
      const s=document.getElementById('extraSearch-'+db);
      renderExtraList(db, s ? s.value : '');
    }
  })();
  return fullCatalogPromise;
}

function renderExtraList(db, query=''){
  const g=document.getElementById('extraGrid-'+db),l=document.getElementById('extraLoading-'+db);
  if(!g)return;
  if(l)l.style.display='none';
  const q=(query||'').toLowerCase().trim();
  const src=EXTRA_GAMES[db]||[];
  const filtered=q?src.filter(x=>(x.name||'').toLowerCase().includes(q)):src;
  g.innerHTML='';
  if(!filtered.length){g.innerHTML='<div style="padding:30px 0;color:#777;font-size:13px">No games loaded for this source.</div>';return}
  const limit=150;
  const slice=filtered.slice(0,limit);
  slice.forEach(o=>{
    const c=document.createElement('div'); c.className='extra-game-card';
    const im=document.createElement('img'); im.loading='lazy'; im.src=o.cover||makeFallbackCover(o.name||'Game'); im.onerror=()=>{im.onerror=null;im.src=makeFallbackCover(o.name||'Game')};
    const nm=document.createElement('div'); nm.className='extra-game-name'; nm.textContent=o.name||prettifyName(o.url);
    const bt=document.createElement('div'); bt.className='extra-game-btns';
    const ob=document.createElement('button'); ob.textContent='Open'; ob.onclick=()=>fetchGame(o.url);
    const sb=document.createElement('button'); sb.textContent='Save'; sb.onclick=()=>{fetch(o.url+'?v='+Date.now()).then(r=>r.text()).then(h=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=(o.name||'game').replace(/[^\w\-]+/g,'_')+'.html';document.body.appendChild(a);a.click();a.remove()}).catch(()=>alert('Download failed.'))};
    bt.append(ob,sb); c.append(im,nm,bt); g.appendChild(c);
  });
  if(filtered.length>limit){
    const btn=document.createElement('button'); btn.className='load-more-btn'; btn.textContent='Load all '+filtered.length+' games (showing '+limit+')';
    let shown=limit;
    btn.onclick=()=>{
      const next=Math.min(filtered.length,shown+300);
      for(let i=shown;i<next;i++){
        const o=filtered[i]; const c=document.createElement('div'); c.className='extra-game-card';
        const im=document.createElement('img'); im.loading='lazy'; im.src=o.cover||makeFallbackCover(o.name||'Game'); im.onerror=()=>{im.onerror=null;im.src=makeFallbackCover(o.name||'Game')};
        const nm=document.createElement('div'); nm.className='extra-game-name'; nm.textContent=o.name||prettifyName(o.url);
        const bt=document.createElement('div'); bt.className='extra-game-btns';
        const ob=document.createElement('button'); ob.textContent='Open'; ob.onclick=()=>fetchGame(o.url);
        const sb=document.createElement('button'); sb.textContent='Save'; sb.onclick=()=>{fetch(o.url+'?v='+Date.now()).then(r=>r.text()).then(h=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=(o.name||'game').replace(/[^\w\-]+/g,'_')+'.html';document.body.appendChild(a);a.click();a.remove()}).catch(()=>alert('Download failed.'))};
        bt.append(ob,sb); c.append(im,nm,bt); g.appendChild(c);
      }
      shown=next;
      if(shown>=filtered.length)btn.remove(); else btn.textContent='Load more ('+(filtered.length-shown)+' remaining)';
    };
    g.parentNode.insertBefore(btn, g.nextSibling);
  }
}

async function activateExtra(db){
  document.querySelectorAll('.extra-source-panel').forEach(p=>p.classList.toggle('active',p.dataset.panel===db));
  const g=document.getElementById('extraGrid-'+db),l=document.getElementById('extraLoading-'+db),s=document.getElementById('extraSearch-'+db);
  if(!g)return;
  if(l){l.style.display='block';l.textContent='Loading full catalog...'}
  renderExtraList(db, s?s.value:'');
  if(s)s.oninput=()=>renderExtraList(db, s.value);
  await loadFullCatalog();
  renderExtraList(db, s?s.value:'');
}

loadFullCatalog();

// ============================================================
// BACKGROUND CANVAS
// ============================================================
(()=>{
  const cv=document.getElementById('bgCanvas'); if(!cv)return;
  const c=cv.getContext('2d',{alpha:false}), TAU=Math.PI*2;
  const rand=(a,b)=>a+Math.random()*(b-a);
  const hsl=(h,s,l,a=1)=>`hsla(${h}, ${s}%, ${l}%, ${a})`;
  const ptr={x:0,y:0};
  let W=0,H=0,DPR=1,time=0,speed=1,cur=null,curId=null,last=performance.now();
  const defs=[], reg=(id,name,make)=>defs.push({id,name,make});
  function fit(){DPR=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);c.setTransform(DPR,0,0,DPR,0,0);if(cur){if(cur.resize)cur.resize(W,H);cur.draw(c,W,H,time,0)}}
  addEventListener('resize',fit); addEventListener('pointermove',e=>{ptr.x=e.clientX;ptr.y=e.clientY},{passive:true});
  reg('aurora','Aurora',()=>{const bands=Array.from({length:5},(_,i)=>({hue:20+i*14,sp:rand(.1,.25),amp:rand(30,70),y:.3+i*.11}));return{draw(c,w,h,t){c.fillStyle='#070402';c.fillRect(0,0,w,h);c.globalCompositeOperation='lighter';for(const b of bands){const y=(b.y+Math.sin(t*b.sp+b.hue)*.06)*h,top=y-h*.22,bot=y+h*.22,g=c.createLinearGradient(0,top,0,bot);g.addColorStop(0,hsl(b.hue,90,55,0));g.addColorStop(.5,hsl(b.hue,95,60,.28));g.addColorStop(1,hsl(b.hue+40,90,50,0));c.fillStyle=g;c.beginPath();c.moveTo(0,top);for(let x=0;x<=w;x+=16)c.lineTo(x,top+Math.sin(x*.004+t*b.sp*2+b.hue)*b.amp);c.lineTo(w,bot);for(let x=w;x>=0;x-=16)c.lineTo(x,bot+Math.sin(x*.004+t*b.sp*2+b.hue)*b.amp);c.closePath();c.fill()}c.globalCompositeOperation='source-over'}}});
  reg('particles','Particles',()=>{let pts=[];const build=()=>{pts=Array.from({length:90},()=>({x:Math.random()*W,y:Math.random()*H,vx:rand(-18,18),vy:rand(-18,18),r:rand(1,2.4)}))};return{resize(){build()},draw(c,w,h,t,dt){c.fillStyle='#080504';c.fillRect(0,0,w,h);for(const p of pts){p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<-10)p.x=w+10;if(p.x>w+10)p.x=-10;if(p.y<-10)p.y=h+10;if(p.y>h+10)p.y=-10}c.strokeStyle='rgba(255,140,60,.14)';for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y;if(dx*dx+dy*dy<15000){c.beginPath();c.moveTo(pts[i].x,pts[i].y);c.lineTo(pts[j].x,pts[j].y);c.stroke()}}c.fillStyle='rgba(255,190,120,.85)';for(const p of pts){c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill()}}}});
  reg('silk','Silk',()=>({draw(c,w,h,t){c.fillStyle='#0a0705';c.fillRect(0,0,w,h);for(let i=0;i<46;i++){const u=i/46,yb=(u-.5)*h*.9+h*.5;c.beginPath();for(let x=0;x<=w;x+=12){const y=yb+Math.sin(x*.006+t*.9+i*.35)*(18+Math.sin(t*.5+i)*14)+Math.sin(x*.013+t*1.6+i*.7)*10;x?c.lineTo(x,y):c.moveTo(x,y)}c.strokeStyle=hsl(20+u*30,85,55+u*10,.22);c.lineWidth=1.2;c.stroke()}}}));
  reg('squares','Squares',()=>({draw(c,w,h,t){c.fillStyle='#070503';c.fillRect(0,0,w,h);const sz=44,cols=Math.ceil(w/sz),rows=Math.ceil(h/sz),ox=(w-cols*sz)/2,oy=(h-rows*sz)/2;c.lineWidth=1.3;for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const cx=ox+x*sz+sz/2,cy=oy+y*sz+sz/2,pl=.5+.5*Math.sin(t*1.4+x*.45+y*.45);c.strokeStyle=hsl(28,90,55,.05+pl*.4);const s=sz*(.35+pl*.5);c.strokeRect(cx-s/2,cy-s/2,s,s)}}}));
  reg('dotgrid','Dot Grid',()=>({draw(c,w,h,t){c.fillStyle='#060403';c.fillRect(0,0,w,h);const gp=34,cols=Math.ceil(w/gp)+1,rows=Math.ceil(h/gp)+1,px=ptr.x||w/2,py=ptr.y||h/2;for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const cx=x*gp,cy=y*gp,d=Math.hypot(cx-px,cy-py),pl=.5+.5*Math.sin(t*2-d*.02),r=.9+pl*1.8*Math.max(0,1-d/400);c.fillStyle=hsl(26,90,60,.18+pl*.35);c.beginPath();c.arc(cx,cy,r,0,TAU);c.fill()}}}));
  reg('waves','Waves',()=>({draw(c,w,h,t){c.fillStyle='#050403';c.fillRect(0,0,w,h);for(let i=0;i<6;i++){const u=i/6,b=h*(.45+u*.5);c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=10)c.lineTo(x,b+Math.sin(x*.008+t*(.6+u)+i)*(14+u*26)+Math.sin(x*.021-t*.9)*8);c.lineTo(w,h);c.closePath();c.fillStyle=hsl(18+u*20,85,38+u*14,.16);c.fill()}}}));
  reg('threads','Threads',()=>({draw(c,w,h,t){c.fillStyle='#060403';c.fillRect(0,0,w,h);c.lineWidth=1.1;for(let i=0;i<16;i++){const u=i/16,y1=u*h,y2=(1-u)*h,ph=t*.7+i*.6;c.beginPath();c.moveTo(0,y1);c.bezierCurveTo(w*.5+Math.sin(ph)*w*.35,y1+Math.cos(ph*.8)*60,w*.5-Math.cos(ph)*w*.35,y2+Math.sin(ph*.8)*60,w,y2);c.strokeStyle=hsl(24+u*26,90,58,.28);c.stroke()}}}));
  reg('lightrays','Light Rays',()=>({draw(c,w,h,t){c.fillStyle='#080502';c.fillRect(0,0,w,h);c.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const a=-.7+(i/6)*1.4+Math.sin(t*.25+i)*.12;c.save();c.translate(w/2,h*.1);c.rotate(a);const g=c.createLinearGradient(0,0,0,h*1.2);g.addColorStop(0,'rgba(255,180,90,.3)');g.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=g;c.beginPath();c.moveTo(-14,0);c.lineTo(14,0);c.lineTo(70,h*1.2);c.lineTo(-70,h*1.2);c.closePath();c.fill();c.restore()}c.globalCompositeOperation='source-over'}}));
  reg('orb','Orb',()=>{const ds=Array.from({length:90},()=>({ang:Math.random()*TAU,rad:rand(.55,1),sp:rand(.08,.3),size:rand(1,2.2)}));return{draw(c,w,h,t){c.fillStyle='#050302';c.fillRect(0,0,w,h);const cx=w/2,cy=h/2,b=Math.min(w,h)*.22,pl=1+Math.sin(t*1.2)*.08,g=c.createRadialGradient(cx,cy,0,cx,cy,b*2.6*pl);g.addColorStop(0,'rgba(255,190,110,.55)');g.addColorStop(.35,'rgba(255,120,40,.22)');g.addColorStop(1,'rgba(255,80,20,0)');c.fillStyle=g;c.beginPath();c.arc(cx,cy,b*2.6*pl,0,TAU);c.fill();c.fillStyle='rgba(255,200,140,.6)';for(const d of ds){const a=d.ang+t*d.sp;c.beginPath();c.arc(cx+Math.cos(a)*b*2.2*d.rad,cy+Math.sin(a)*b*1.4*d.rad,d.size,0,TAU);c.fill()}}}});
  reg('hyperspeed','Hyperspeed',()=>{let st=[];const build=()=>{st=Array.from({length:220},()=>({x:rand(-1,1),y:rand(-1,1),z:rand(.05,1)}))};return{resize(){build()},draw(c,w,h,t,dt){c.fillStyle='#050303';c.fillRect(0,0,w,h);const cx=w/2,cy=h/2,fov=Math.min(w,h)*.9;for(const s of st){s.z-=dt*.22;if(s.z<=.02){s.x=rand(-1,1);s.y=rand(-1,1);s.z=1}const x1=cx+(s.x/s.z)*fov*.3,y1=cy+(s.y/s.z)*fov*.3,z2=s.z+.04,x2=cx+(s.x/z2)*fov*.3,y2=cy+(s.y/z2)*fov*.3;c.strokeStyle=`rgba(255,180,110,${.15+(1-s.z)*.65})`;c.lineWidth=(1-s.z)*2+.4;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}}}});
  reg('ripple','Ripple Grid',()=>{const rg=[];let tm=0;return{draw(c,w,h,t,dt){c.fillStyle='#050403';c.fillRect(0,0,w,h);tm-=dt;if(tm<=0){tm=.55;rg.push({x:rand(w*.15,w*.85),y:rand(h*.15,h*.85),r:0})}for(let i=rg.length-1;i>=0;i--){const g=rg[i];g.r+=dt*260;const a=Math.max(0,.55-g.r/(Math.min(w,h)*.9));if(a<=0){rg.splice(i,1);continue}c.strokeStyle=`rgba(255,150,70,${a})`;c.lineWidth=1.4;c.beginPath();c.arc(g.x,g.y,g.r,0,TAU);c.stroke()}}}});
  reg('grid','Grid',()=>({draw(c,w,h,t){c.fillStyle='#050403';c.fillRect(0,0,w,h);const hz=h*.55,cx=w/2;c.strokeStyle='rgba(255,140,60,.3)';c.lineWidth=1;for(let i=-10;i<=10;i++){c.beginPath();c.moveTo(cx+i*(w*.06),h);c.lineTo(cx+i*6,hz);c.stroke()}for(let i=0;i<14;i++){const p=(i+(t*.6)%1)/14,y=hz+Math.pow(p,2.2)*(h-hz);c.globalAlpha=.25+p*.55;c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}c.globalAlpha=1}}));
  reg('beams','Beams',()=>({draw(c,w,h,t){c.fillStyle='#060404';c.fillRect(0,0,w,h);c.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const x=((i/8)+Math.sin(t*.18+i)*.04)*w;const g=c.createLinearGradient(x-20,0,x+20,0);g.addColorStop(0,'rgba(255,120,40,0)');g.addColorStop(.5,'rgba(255,180,90,.18)');g.addColorStop(1,'rgba(255,80,20,0)');c.fillStyle=g;c.save();c.translate(x,h);c.rotate(Math.sin(t*.12+i)*.14);c.fillRect(-16,-h*1.15,32,h*1.15);c.restore()}c.globalCompositeOperation='source-over'}}));
  reg('bubbles','Bubbles',()=>{const bs=Array.from({length:55},()=>({x:Math.random(),y:Math.random(),r:rand(4,26),sp:rand(.03,.12),ph:Math.random()*TAU}));return{draw(c,w,h,t){c.fillStyle='#05070a';c.fillRect(0,0,w,h);for(const b of bs){const y=((b.y-t*b.sp)%1+1)%1;const x=b.x*w+Math.sin(t*.5+b.ph)*18;const cy=y*h;c.strokeStyle='rgba(140,200,255,.22)';c.lineWidth=1.2;c.beginPath();c.arc(x,cy,b.r,0,TAU);c.stroke();c.fillStyle='rgba(120,180,255,.05)';c.fill()}}}});
  reg('galaxy','Galaxy',()=>{const st=Array.from({length:320},()=>({a:Math.random()*TAU,d:Math.pow(Math.random(),.6),sp:rand(.05,.22),sz:rand(.6,1.8),hue:rand(200,340)}));return{draw(c,w,h,t){c.fillStyle='#030206';c.fillRect(0,0,w,h);const cx=w/2,cy=h/2,R=Math.min(w,h)*.45;for(const s of st){const ang=s.a+t*s.sp*(1.2-s.d*.6);const x=cx+Math.cos(ang)*s.d*R;const y=cy+Math.sin(ang)*s.d*R*.42;c.fillStyle=`hsla(${s.hue},90%,75%,${.25+s.d*.5})`;c.beginPath();c.arc(x,y,s.sz,0,TAU);c.fill()}const g=c.createRadialGradient(cx,cy,0,cx,cy,R*.5);g.addColorStop(0,'rgba(255,160,90,.18)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,w,h)}}});
  reg('iridescence','Iridescence',()=>({draw(c,w,h,t){c.fillStyle='#070508';c.fillRect(0,0,w,h);for(let i=0;i<5;i++){const cx=w*(.25+.5*Math.sin(t*.22+i*1.3)*.5+.5),cy=h*(.3+.4*Math.cos(t*.18+i)*.5+.5);const r=Math.max(w,h)*.45;const g=c.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,`hsla(${260+i*35+t*18},95%,62%,.32)`);g.addColorStop(.5,`hsla(${200+i*45+t*14},90%,55%,.12)`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,w,h)}c.fillStyle='rgba(255,255,255,.03)';for(let y=0;y<h;y+=4)c.fillRect(0,y,w,1)}}));
  reg('lightning','Lightning',()=>{let bolts=[],tm=0;return{draw(c,w,h,t,dt){c.fillStyle='#05060a';c.fillRect(0,0,w,h);tm-=dt;if(tm<=0){tm=rand(.35,.9);const pts=[{x:rand(w*.1,w*.9),y:0}];let x=pts[0].x,y=0;while(y<h){y+=rand(25,70);x+=rand(-45,45);pts.push({x,y})}bolts.push({pts,life:1})}for(let i=bolts.length-1;i>=0;i--){const b=bolts[i];b.life-=dt*2.4;if(b.life<=0){bolts.splice(i,1);continue}c.strokeStyle=`rgba(200,225,255,${b.life*.75})`;c.lineWidth=1.8;c.beginPath();c.moveTo(b.pts[0].x,b.pts[0].y);for(let j=1;j<b.pts.length;j++)c.lineTo(b.pts[j].x,b.pts[j].y);c.stroke()}}}});
  reg('metaballs','Meta Balls',()=>{const bs=Array.from({length:9},()=>({x:Math.random(),y:Math.random(),vx:rand(-.12,.12),vy:rand(-.12,.12),r:rand(40,95),hue:rand(15,55)}));return{draw(c,w,h,t,dt){c.fillStyle='#050302';c.fillRect(0,0,w,h);c.globalCompositeOperation='lighter';for(const b of bs){b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<0||b.x>1)b.vx*=-1;if(b.y<0||b.y>1)b.vy*=-1;const x=b.x*w,y=b.y*h;const g=c.createRadialGradient(x,y,0,x,y,b.r);g.addColorStop(0,`hsla(${b.hue},95%,58%,.35)`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,b.r,0,TAU);c.fill()}c.globalCompositeOperation='source-over'}}});
  reg('plasma','Plasma Wave',()=>({draw(c,w,h,t){c.fillStyle='#060308';c.fillRect(0,0,w,h);for(let i=0;i<8;i++){c.beginPath();for(let x=0;x<=w;x+=12){const y=h*(.2+i*.09)+Math.sin(x*.009+t*1.3+i*.7)*34+Math.cos(x*.004-t*.8+i)*22;x?c.lineTo(x,y):c.moveTo(x,y)}c.strokeStyle=`hsla(${280+i*18+Math.sin(t+i)*20},92%,62%,.32)`;c.lineWidth=2.2;c.stroke()}}}));
  reg('sparkles','Sparkles',()=>{const sp=Array.from({length:140},()=>({x:Math.random(),y:Math.random(),s:rand(.6,2.4),ph:Math.random()*TAU,sp:rand(.8,2.6)}));return{draw(c,w,h,t){c.fillStyle='#050403';c.fillRect(0,0,w,h);for(const p of sp){const a=.25+.75*Math.abs(Math.sin(t*p.sp+p.ph));c.fillStyle=`rgba(255,215,150,${a})`;c.beginPath();c.arc(p.x*w,p.y*h,p.s*a,0,TAU);c.fill()}}}});
  reg('starfield','Starfield',()=>{const st=Array.from({length:260},()=>({x:Math.random(),y:Math.random(),z:rand(.1,1),hue:rand(20,60)}));return{draw(c,w,h,t,dt){c.fillStyle='#040307';c.fillRect(0,0,w,h);for(const s of st){s.z-=dt*.06;if(s.z<=.05){s.z=1;s.x=Math.random();s.y=Math.random()}const r=(1.1-s.z)*2.2;const x=(s.x-.5)*(1.2-s.z*.4)*w+w/2;const y=(s.y-.5)*(1.2-s.z*.4)*h+h/2;c.fillStyle=`hsla(${s.hue},85%,80%,${.25+(1-s.z)*.75})`;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}}}});
  reg('tunnel','Tunnel',()=>({draw(c,w,h,t){c.fillStyle='#050308';c.fillRect(0,0,w,h);const cx=w/2,cy=h/2;c.lineWidth=1.3;for(let i=0;i<18;i++){const p=((i/18)+(t*.16)%(1/18))%1;const r=Math.pow(p,1.8)*Math.max(w,h)*.75;const hue=(i*18+t*25)%360;c.strokeStyle=`hsla(${hue},90%,60%,${.55*(1-p)})`;c.beginPath();c.arc(cx,cy,r,0,TAU);c.stroke()}}}));
  reg('vortex','Vortex',()=>({draw(c,w,h,t){c.fillStyle='#040205';c.fillRect(0,0,w,h);const cx=w/2,cy=h/2;c.lineWidth=1.5;for(let arm=0;arm<6;arm++){c.beginPath();for(let i=0;i<140;i++){const a=arm*(TAU/6)+i*.045+t*.7;const r=i*Math.min(w,h)/360;c.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}c.strokeStyle=`hsla(${(arm*45+t*30)%360},95%,62%,.35)`;c.stroke()}}}));
  reg('retrogrid','Retro Grid',()=>({draw(c,w,h,t){c.fillStyle='#08020c';c.fillRect(0,0,w,h);const hz=h*.55,cx=w/2;const sun=c.createRadialGradient(cx,hz,10,cx,hz,Math.min(w,h)*.3);sun.addColorStop(0,'rgba(255,90,150,.55)');sun.addColorStop(1,'rgba(255,90,150,0)');c.fillStyle=sun;c.beginPath();c.arc(cx,hz,Math.min(w,h)*.3,Math.PI,0);c.fill();c.strokeStyle='rgba(255,60,180,.45)';c.lineWidth=1.2;for(let i=-12;i<=12;i++){c.beginPath();c.moveTo(cx+i*(w*.05),h);c.lineTo(cx+i*5,hz);c.stroke()}for(let i=0;i<16;i++){const p=(i+(t*.8)%1)/16,y=hz+Math.pow(p,2.4)*(h-hz);c.strokeStyle=`rgba(80,210,255,${.15+p*.5})`;c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}}}));
  reg('neonrain','Neon Rain',()=>{const cols=Array.from({length:40},()=>({x:Math.random(),y:Math.random(),sp:rand(.25,.75),len:rand(40,130),hue:rand(170,320)}));return{draw(c,w,h,t,dt){c.fillStyle='#040407';c.fillRect(0,0,w,h);for(const r of cols){r.y+=r.sp*dt;if(r.y>1.15){r.y=-.1;r.x=Math.random();r.hue=rand(170,320)}const x=r.x*w,y=r.y*h;const g=c.createLinearGradient(x,y-r.len,x,y);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`hsla(${r.hue},95%,65%,.55)`);c.strokeStyle=g;c.lineWidth=1.7;c.beginPath();c.moveTo(x,y-r.len);c.lineTo(x,y);c.stroke()}}}});
  reg('darkveil','Dark Veil',()=>({draw(c,w,h,t){c.fillStyle='#030304';c.fillRect(0,0,w,h);for(let i=0;i<7;i++){const g=c.createRadialGradient(w*(.5+Math.sin(t*.15+i)*.35),h*(.5+Math.cos(t*.12+i*1.2)*.35),0,w/2,h/2,Math.max(w,h)*.7);g.addColorStop(0,`rgba(${60+i*12},${35+i*6},${90+i*10},.16)`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,w,h)}}}));
  reg('liquid','Liquid Chrome',()=>({draw(c,w,h,t){c.fillStyle='#08090c';c.fillRect(0,0,w,h);for(let i=0;i<6;i++){c.beginPath();for(let x=0;x<=w;x+=14){const y=h*(.35+i*.09)+Math.sin(x*.006+t*(.8+i*.1)+i)*45+Math.cos(x*.011-t*.5)*20;x?c.lineTo(x,y):c.moveTo(x,y)}c.strokeStyle=`hsla(${200+i*16},18%,${68-i*4}%,.35)`;c.lineWidth=3;c.stroke()}}}));
  reg('synthwave','Synthwave',()=>({draw(c,w,h,t){c.fillStyle='#090214';c.fillRect(0,0,w,h);const hz=h*.52;for(let y=0;y<hz;y+=6){const a=y/hz;c.fillStyle=`rgba(${Math.round(35+a*130)},${Math.round(10+a*25)},${Math.round(70+a*90)},${.14+a*.22})`;c.fillRect(0,y,w,6)}c.strokeStyle='rgba(255,70,180,.5)';c.lineWidth=1.2;const cx=w/2;for(let i=-14;i<=14;i++){c.beginPath();c.moveTo(cx+i*w*.06,h);c.lineTo(cx+i*4,hz);c.stroke()}for(let i=0;i<13;i++){const p=(i+(t*.75)%1)/13,y=hz+Math.pow(p,2)*(h-hz);c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}}}));
  reg('rings','Ring Shimmer',()=>({draw(c,w,h,t){c.fillStyle='#040308';c.fillRect(0,0,w,h);const cx=w/2,cy=h/2;for(let i=0;i<12;i++){const p=((i/12)+(t*.12)%(1/12))%1;const r=p*Math.min(w,h)*.46;c.strokeStyle=`hsla(${25+i*22+t*20},92%,62%,${.65*(1-p)})`;c.lineWidth=2.2*(1-p)+.4;c.beginPath();c.arc(cx,cy,r,0,TAU);c.stroke()}}}));
  reg('off','Off',()=>({draw(c,w,h){c.fillStyle='#0b0704';c.fillRect(0,0,w,h)}}));
  function mount(id){const d=defs.find(x=>x.id===id)||defs[0];curId=d.id;cur=d.make();if(cur.resize)cur.resize(W,H);cur.draw(c,W,H,time,0);document.querySelectorAll('.bg-tile').forEach(e=>e.classList.toggle('active',e.dataset.id===d.id))}
  function frame(now){const dt=Math.min(.05,(now-last)/1000||.016);last=now;time+=dt*speed;if(cur)cur.draw(c,W,H,time,dt);requestAnimationFrame(frame)}
  fit();
  const anim=defs.filter(d=>d.id!=='off').map(d=>d.id);
  speed=Number(localStorage.getItem('ubg.bg.speed')||1);
  mount(anim[Math.floor(Math.random()*anim.length)]);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){last=performance.now();requestAnimationFrame(frame)}
  const ge=document.getElementById('bgGrid');
  if(ge){const cnt=document.getElementById('bgCount');if(cnt)cnt.textContent=defs.length;for(const d of defs){const b=document.createElement('button');b.className='bg-tile'+(d.id===curId?' active':'');b.dataset.id=d.id;b.textContent=d.name;b.onclick=()=>mount(d.id);ge.appendChild(b)}}
  const sp=document.getElementById('bgSpeed');if(sp){sp.value=speed;sp.oninput=()=>{speed=Number(sp.value);localStorage.setItem('ubg.bg.speed',String(speed))}}
})();

// ============================================================
// KANYE HERO QUOTE
// ============================================================
const KANYE_FALLBACKS = [
  'I still think I am the greatest.',
  'Imma let you finish, but this site is the best of all time.',
  'No one man should have all that power — except this catalog.',
  'Believe in yourself and anything is possible.'
];
async function loadKanye(){
  const el = document.getElementById('kanyeQuote');
  if(!el) return;
  el.textContent = 'Loading quote…';
  try{
    const r = await fetchWithTimeout('https://api.kanye.rest/?t=' + Date.now(), 6000);
    if(!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    if(!j || !j.quote) throw new Error('empty');
    el.textContent = '“' + j.quote + '”';
  }catch(e){
    el.textContent = '“' + KANYE_FALLBACKS[Math.floor(Math.random() * KANYE_FALLBACKS.length)] + '”';
  }
}
loadKanye();

// ============================================================
// TALLY OVERLAY + TIMED NUDGE (every 5 min)
// ============================================================
const TALLY_URL = 'https://tally.so/embed/8Neevl?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1';
const TALLY_NUDGE_MS = 5 * 60 * 1000;
const TALLY_NUDGE_TEXT = 'Hey! Enjoying P2P v2? Recommendations help us improve and grow!';

function openTally(headline){
  if(document.getElementById('tallyOverlay')) return;

  const ov = document.createElement('div');
  ov.id = 'tallyOverlay';
  ov.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center;padding:24px';

  const wrap = document.createElement('div');
  wrap.style.cssText = 'width:min(720px,94vw);height:min(82vh,820px);background:#0d0a08;border:1px solid #2a1a0c;border-left:3px solid #ff7a00;overflow:hidden;position:relative;display:flex;flex-direction:column;transition:height .2s';

  const cb = document.createElement('button');
  cb.type = 'button';
  cb.setAttribute('aria-label','Close');
  cb.textContent = '×';
  cb.style.cssText = 'position:absolute;top:14px;right:14px;width:42px;height:42px;border:0;border-radius:50%;background:rgba(20,20,20,.95);color:#fff;font-size:27px;line-height:1;z-index:5;cursor:pointer';

  if(headline){
    const hb = document.createElement('div');
    hb.style.cssText = 'flex:0 0 auto;padding:16px 62px 14px 20px;font-family:Oxanium,sans-serif;font-size:15px;font-weight:700;letter-spacing:.03em;color:#fff;background:#120d09;border-bottom:1px solid #2a1a0c;line-height:1.45';
    hb.textContent = headline;
    wrap.appendChild(hb);
  }

  const f = document.createElement('iframe');
  f.title = 'Recommendations form';
  f.src = TALLY_URL;
  f.style.cssText = 'width:100%;flex:1 1 auto;border:0;background:transparent;display:block;min-height:0';
  f.setAttribute('allowfullscreen','');
  f.setAttribute('allow','autoplay; fullscreen');
  f.setAttribute('frameborder','0');

  wrap.appendChild(f);
  wrap.appendChild(cb);
  ov.appendChild(wrap);

  let prevOverflow = document.body.style.overflow;

  const close = () => {
    window.removeEventListener('message', onMsg);
    document.removeEventListener('keydown', onKey);
    document.body.style.overflow = prevOverflow;
    ov.remove();
  };

  const onMsg = e => {
    if(e.origin !== 'https://tally.so') return;
    let h = 0;
    if(typeof e.data === 'number') h = e.data;
    else if(e.data && typeof e.data === 'object'){
      if(typeof e.data.height === 'number') h = e.data.height;
      else if(typeof e.data.payload === 'number') h = e.data.payload;
    }
    if(h > 200){
      wrap.style.height = Math.min(Math.max(h, 320), window.innerHeight * 0.88) + 'px';
    }
  };
  const onKey = e => { if(e.key === 'Escape') close(); };

  cb.onclick = close;
  ov.addEventListener('click', e => { if(e.target === ov) close(); });

  window.addEventListener('message', onMsg);
  document.addEventListener('keydown', onKey);
  document.body.style.overflow = 'hidden';
  document.body.appendChild(ov);
}

setInterval(() => {
  if(document.visibilityState === 'hidden') return;
  if(document.getElementById('tallyOverlay')) return;
  openTally(TALLY_NUDGE_TEXT);
}, TALLY_NUDGE_MS);

// ============================================================
// LIVE LEADERBOARD — most played, global across mirrors
// Upstash Redis REST
// ============================================================
const LB_CONFIG = {
  url: 'https://uncommon-cowbird-260702.upstash.io',
  token: 'gQAAAAAAA_peAAIgcDI1ZTYyNGYxNGIzYjA0ZjVlYTQzOTZlOGY2YWQ2NTRjOA',
  zset: 'p2p:leaderboard',
  hash: 'p2p:game-meta',
  top: 10
};
const LB_LOCAL_KEY = 'p2p.lb.local.v1';
const LB_ENABLED = /^https:\/\//i.test(LB_CONFIG.url) && !!LB_CONFIG.token && !LB_CONFIG.url.includes('YOUR') && !LB_CONFIG.token.includes('YOUR');
const LB_EXCLUDE = /\/(GameWebSight|DATA|aidata|game|duckmath|chat|gn)(\?|#|$)/i;

function lbFetch(url, opts, ms){
  ms = ms || 6000;
  return new Promise((resolve, reject) => {
    const ac = new AbortController();
    const to = setTimeout(() => { ac.abort(); reject(new Error('timeout')); }, ms);
    fetch(url, Object.assign({ signal: ac.signal }, opts || {})).then(
      r => { clearTimeout(to); resolve(r); },
      e => { clearTimeout(to); reject(e); }
    );
  });
}
async function lbPipeline(cmds){
  const base = LB_CONFIG.url.replace(/\/+$/, '');
  const r = await lbFetch(base + '/pipeline', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + LB_CONFIG.token, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds),
    cache: 'no-store'
  }, 6000);
  if(!r.ok) throw new Error('HTTP ' + r.status);
  const j = await r.json();
  if(!Array.isArray(j)) throw new Error('bad pipeline response');
  return j.map(x => (x && typeof x === 'object' && 'result' in x) ? x.result : null);
}

function lbLocalMap(){
  try{ const m = JSON.parse(localStorage.getItem(LB_LOCAL_KEY) || '{}'); return (m && typeof m === 'object') ? m : {}; }
  catch(e){ return {}; }
}
function lbLocalSave(m){ try{ localStorage.setItem(LB_LOCAL_KEY, JSON.stringify(m)); }catch(e){} }

function lbGameId(url){
  let u = String(url || '').trim();
  try{ u = new URL(u, location.href).href; }catch(e){}
  u = u.split('#')[0].split('?')[0];
  let h = 0x811c9dc5;
  for(let i = 0; i < u.length; i++){
    h ^= u.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  h >>>= 0;
  return 'g' + h.toString(16).padStart(8, '0');
}
function lbTitleFromUrl(url){
  let s = String(url || '').split('/').pop() || 'Game';
  s = s.replace(/\.html?$/i, '').replace(/\?.*$/, '').replace(/^cl/i, '').replace(/[-_]+/g, ' ').trim();
  return s ? s.replace(/\b\w/g, c => c.toUpperCase()) : 'Game';
}

function lbRecordPlay(url, title, img){
  if(!url) return;
  if(LB_EXCLUDE.test(url)) return;
  const id = lbGameId(url);
  const entry = (CATALOG_MASTER && CATALOG_MASTER.get) ? CATALOG_MASTER.get(url) : null;
  const t = title || (entry && entry.title) || lbTitleFromUrl(url);
  const i = img || (entry && entry.img) || '';
  const m = lbLocalMap();
  const cur = (m[id] && typeof m[id] === 'object') ? m[id] : { c: 0 };
  cur.t = t; cur.i = i || cur.i || ''; cur.u = url; cur.c = (Number(cur.c) || 0) + 1;
  m[id] = cur; lbLocalSave(m);
  if(LB_ENABLED){
    lbPipeline([
      ['ZINCRBY', LB_CONFIG.zset, '1', id],
      ['HSET', LB_CONFIG.hash, id, JSON.stringify({ t, i: cur.i, u: url })]
    ]).then(() => lbRender()).catch(() => {});
  } else {
    lbRender();
  }
}

async function lbRender(){
  const grid = document.getElementById('popularGrid');
  const sub = document.getElementById('popSub');
  if(!grid) return;
  let rows = [];
  try{
    if(LB_ENABLED){
      const r1 = await lbPipeline([['ZREVRANGE', LB_CONFIG.zset, 0, LB_CONFIG.top - 1, 'WITHSCORES']]);
      const flat = r1[0] || [];
      const ids = [];
      for(let i = 0; i < flat.length; i += 2) ids.push(flat[i]);
      if(ids.length){
        const r2 = await lbPipeline([['HMGET', LB_CONFIG.hash, ...ids]]);
        const metas = r2[0] || [];
        ids.forEach((id, k) => {
          const sc = Number(flat[k*2+1]) || 0;
          let meta = null;
          try{ meta = JSON.parse(metas[k] || 'null'); }catch(e){}
          if(meta && meta.u) rows.push({ id, c: sc, t: meta.t || 'Game', i: meta.i || '', u: meta.u });
        });
      }
    }
  }catch(e){}
  if(!rows.length){
    const m = lbLocalMap();
    rows = Object.keys(m)
      .map(id => ({ id, c: Number(m[id].c) || 0, t: m[id].t || 'Game', i: m[id].i || '', u: m[id].u || '' }))
      .filter(x => x.u)
      .sort((a, b) => b.c - a.c)
      .slice(0, LB_CONFIG.top);
  }
  if(!rows.length){
    grid.innerHTML = '<div class="pop-empty">No plays recorded yet — open a game to put it on the board.</div>';
    if(sub) sub.textContent = LB_ENABLED ? 'Live global leaderboard' : 'Local (this browser) — connect Upstash for global';
    return;
  }
  grid.innerHTML = '';
  rows.forEach((row, idx) => {
    const c = document.createElement('div'); c.className = 'extra-game-card pop-card';
    const rk = document.createElement('span');
    rk.className = 'pop-rank' + (idx === 0 ? ' r1' : idx === 1 ? ' r2' : idx === 2 ? ' r3' : '');
    rk.textContent = '#' + (idx + 1);
    const im = document.createElement('img'); im.loading = 'lazy'; im.decoding = 'async'; im.referrerPolicy = 'no-referrer';
    im.src = row.i || makeFallbackCover(row.t);
    im.onerror = () => { im.onerror = null; im.src = makeFallbackCover(row.t); };
    const nm = document.createElement('div'); nm.className = 'extra-game-name'; nm.textContent = row.t;
    const pl = document.createElement('div'); pl.className = 'pop-plays'; pl.textContent = row.c + (row.c === 1 ? ' play' : ' plays');
    const bt = document.createElement('div'); bt.className = 'extra-game-btns';
    const ob = document.createElement('button'); ob.textContent = 'Open'; ob.onclick = () => fetchGame(row.u);
    const tb = document.createElement('button'); tb.textContent = 'Tab'; tb.onclick = () => window.open(row.u, '_blank', 'noopener');
    bt.append(ob, tb);
    c.append(rk, im, nm, pl, bt); grid.appendChild(c);
  });
  if(sub) sub.textContent = LB_ENABLED ? 'Live global leaderboard' : 'Local (this browser) — connect Upstash for global';
}
lbRender();

// record every play — wrap the open paths
(function(){
  const _fg = fetchGame;
  fetchGame = function(u){ lbRecordPlay(u); return _fg(u); };
  const _go = gnOpen;
  gnOpen = function(u, ex){ if(u) lbRecordPlay(u); return _go(u, ex); };
  const _dmo = dmOpen;
  dmOpen = function(o){ if(o && o.url) lbRecordPlay(o.url, o.name || o.id, o.thumb || o.thumbnail); return _dmo(o); };
})();

// ============================================================
// HERO LOCAL CLOCK
// ============================================================
function startHeroClock(){
  const t = document.getElementById('clockTime');
  const z = document.getElementById('clockZone');
  if(!t) return;
  let zone = '';
  try{
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    zone = tz.split('/').pop().replace(/_/g, ' ');
  }catch(e){}
  if(z) z.textContent = zone ? zone + ' time' : 'local time';
  const tick = () => {
    const now = new Date();
    t.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };
  tick();
  setInterval(tick, 1000);
}
startHeroClock();