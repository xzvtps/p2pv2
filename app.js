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
// TITLE HELPERS
// ============================================================
function titleFromUrl(url){
  let path = '';
  try{ path = new URL(String(url||''), location.href).pathname; }catch(e){ path = String(url||'').split('?')[0]; }
  const parts = path.split('/').filter(Boolean);
  let last = (parts.pop() || '').replace(/\.html?$/i,'').replace(/^cl/i,'').replace(/[-_]+/g,' ').trim();
  if(/^\d+$/.test(last)){
    const prev = (parts.pop() || '').replace(/\.html?$/i,'').replace(/^cl/i,'').replace(/[-_]+/g,' ').trim();
    if(prev && !/^\d+$/.test(prev)) last = prev + ' ' + last;
  }
  last = last.replace(/([a-z])([A-Z])/g,'$1 $2').replace(/\s+/g,' ').trim();
  if(!last) return 'Game';
  return last.replace(/\b\w/g, c => c.toUpperCase());
}
function isNumericTitle(t){ return /^\d+$/.test(String(t||'').trim()); }
function cleanTitle(t, url){
  const raw = String(t||'').trim();
  if(raw && !isNumericTitle(raw)) return raw;
  const fromUrl = titleFromUrl(url);
  if(!isNumericTitle(fromUrl)) return fromUrl;
  return raw || fromUrl || 'Game';
}
function makeFallbackCover(title){
  const raw = String(title||'Game').trim() || 'Game';
  const safe = raw.slice(0,16).replace(/[<>&]/g,'');
  const words = raw.split(/\s+/).filter(Boolean);
  let initials = (words[0]||'G').slice(0,1);
  if(words.length>1) initials += (words[1]||'').slice(0,1);
  initials = initials.toUpperCase().replace(/[<>&]/g,'');
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#c97902"/><stop offset="100%" stop-color="#ff3434"/></linearGradient></defs><rect width="300" height="300" fill="url(#g)"/><text x="150" y="158" font-family="Arial,sans-serif" font-size="120" font-weight="700" fill="#fff" text-anchor="middle">'+initials+'</text><text x="150" y="252" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#fff" text-anchor="middle" opacity="0.9">'+safe+'</text></svg>';
  return 'data:image/svg+xml;utf8,'+encodeURIComponent(svg);
}

// ============================================================
// GN-MATH
// ============================================================
let gnLoaded=0,gnZones=[];
const gnCover='https://cdn.jsdelivr.net/gh/freebuisness/covers@main',gnHtml='https://cdn.jsdelivr.net/gh/freebuisness/html@main';
function renderGnRunner(z){
  const g=document.getElementById('gnrunner-grid'); if(!g)return; g.innerHTML='';
  z.forEach(o=>{
    if(!o.name&&!o.url)return;
    const ex=String(o.url||'').startsWith('http'),u=ex?o.url:o.url.replace('{HTML_URL}',gnHtml).replace('{COVER_URL}',gnCover),c=o.cover?o.cover.replace('{COVER_URL}',gnCover).replace('{HTML_URL}',gnHtml):'';
    const title = cleanTitle(o.name, u);
    const d=document.createElement('div'); d.className='gn-card';
    d.innerHTML='<img src="'+(c||findCoverForTitle(title)||makeFallbackCover(title))+'" loading="lazy"><div class="gn-card-name">'+title.replace(/[<>&]/g,'')+'</div><div class="gn-card-btns"><button onclick="gnOpen(\''+u.replace(/'/g,"\\'")+'\','+ex+')">Open</button><button onclick="gnSave(\''+u.replace(/'/g,"\\'")+'\',\''+title.replace(/'/g,"\\'")+'\','+ex+')">Save</button></div>';
    const gi=d.querySelector('img'); gi.onerror=()=>{gi.onerror=null;gi.src=makeFallbackCover(title)};
    g.appendChild(d);
    CATALOG_MASTER.set('gn:'+title+'|'+u, {title,url:u,img:c,source:'GN-Math'});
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
    const title = cleanTitle(o.name, o.url);
    const thumb=o.thumb||o.thumbnail||'';
    const d=document.createElement('div'); d.className='dm-card';
    const im=document.createElement('img'); im.loading='lazy';
    im.src = thumb || makeFallbackCover(title);
    im.onerror=()=>{im.onerror=null;im.src=makeFallbackCover(title)};
    const n=document.createElement('div'); n.className='dm-card-name'; n.textContent=title;
    const b=document.createElement('div'); b.className='dm-card-btns';
    const ob=document.createElement('button'); ob.textContent='Open'; ob.onclick=()=>dmOpen(o);
    const sb=document.createElement('button'); sb.textContent='Save'; sb.onclick=()=>dmSave(o);
    b.append(ob,sb); d.append(im,n,b); g.appendChild(d);
    if(o.url) CATALOG_MASTER.set('dm:'+title+'|'+o.url,{title,url:o.url,img:thumb,source:'Duckmath'});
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
function filterDuckmath(q){q=q.toLowerCase();renderDuckmath(q?dmGames.filter(g=>((g.name&&g.name.toLowerCase().includes(q))||(g.id&&g.id.toLowerCase().includes(q))||(g.url&&g.url.toLowerCase().includes(q)))):dmGames)}

// ============================================================
// SHARED HELPERS
// ============================================================
function fetchWithTimeout(url, ms=5000, opts={}){
  return new Promise((resolve,reject)=>{
    const ac=new AbortController();
    const to=setTimeout(()=>{ac.abort();reject(new Error('timeout'))},ms);
    fetch(url, Object.assign({signal:ac.signal,cache:'no-store'}, opts)).then(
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

// ============================================================
// CLOAKED CHAT (about:blank)
// ============================================================
function openChatCloaked(){
  const w = window.open('about:blank','_blank');
  if(!w){ alert('Popup blocked — allow popups and tap again.'); return; }
  const url = 'https://bitbucket.org/p2p-alt-public/p2p-emis/raw/main/chat';
  w.document.open();
  w.document.write('<html><body style="background:#070402;color:#ff9a3d;font-family:Oxanium,sans-serif;padding:20px">Loading chat…</body></html>');
  w.document.close();
  fetch(url + '?v=' + Date.now())
    .then(r => { if(!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
    .then(h => { w.document.open(); w.document.write(h); w.document.close(); })
    .catch(e => {
      w.document.open();
      w.document.write('<html><body style="background:#111;color:#fff;font-family:sans-serif;padding:20px"><h1>Chat failed to load</h1><pre>' + e + '</pre></body></html>');
      w.document.close();
    });
}

// ============================================================
// INCREMENTAL GRID
// ============================================================
function clearGridState(grid){
  if(grid._observer){ try{grid._observer.disconnect();}catch(e){} grid._observer=null; }
  if(grid._loadBtn && grid._loadBtn.parentNode) grid._loadBtn.remove();
  grid._loadBtn=null;
  if(grid._sentinel && grid._sentinel.parentNode) grid._sentinel.remove();
  grid._sentinel=null;
  grid._loadingAll=false;
}
function mountIncremental(grid, items, makeCard, chunkSize){
  clearGridState(grid);
  grid.innerHTML='';
  const chunk=chunkSize||120;
  let shown=0;
  const parent=grid.parentNode;
  if(!parent) return;
  const btn=document.createElement('button');
  btn.type='button'; btn.className='load-more-btn'; btn.style.display='none';
  const sentinel=document.createElement('div');
  sentinel.style.cssText='width:100%;height:1px;pointer-events:none';
  parent.insertBefore(btn, grid.nextSibling);
  parent.insertBefore(sentinel, btn.nextSibling);
  grid._loadBtn=btn; grid._sentinel=sentinel;

  function append(n){
    if(shown>=items.length) return;
    const end=Math.min(items.length, shown+n);
    const frag=document.createDocumentFragment();
    for(let i=shown;i<end;i++){
      const card=makeCard(items[i]);
      if(card) frag.appendChild(card);
    }
    grid.appendChild(frag);
    shown=end;
    if(shown<items.length){
      btn.style.display='';
      if(!grid._loadingAll){
        btn.disabled=false;
        btn.textContent='Load all '+items.length.toLocaleString()+' games ('+(items.length-shown).toLocaleString()+' remaining)';
      }
    }else{
      btn.style.display='none';
      if(grid._observer){ try{grid._observer.disconnect();}catch(e){} grid._observer=null; }
      if(sentinel.parentNode) sentinel.remove();
    }
  }
  function check(){
    if(shown>=items.length) return;
    if(!sentinel.isConnected || sentinel.offsetParent===null) return;
    if(sentinel.getBoundingClientRect().top < window.innerHeight + 900){
      append(chunk);
      requestAnimationFrame(check);
    }
  }
  btn.onclick=()=>{
    if(shown>=items.length) return;
    grid._loadingAll=true; btn.disabled=true;
    (function step(){
      if(shown>=items.length){ grid._loadingAll=false; return; }
      append(400);
      btn.textContent='Loading all… ('+shown.toLocaleString()+' / '+items.length.toLocaleString()+')';
      requestAnimationFrame(step);
    })();
  };
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>{
      for(const en of entries){
        if(en.isIntersecting){ append(chunk); requestAnimationFrame(check); break; }
      }
    },{rootMargin:'900px 0px'});
    io.observe(sentinel);
    grid._observer=io;
  }
  append(chunk);
  requestAnimationFrame(check);
}

// ============================================================
// GAMESAPI
// ============================================================
function makeCatalogCard(it){
  const tTitle=cleanTitle(it.title,it.url);
  const c=document.createElement('div'); c.className='extra-game-card';
  const im=document.createElement('img'); im.loading='lazy'; im.decoding='async'; im.referrerPolicy='no-referrer';
  im.src=coverForGame(tTitle,it.url,it.img);
  im.onerror=()=>{im.onerror=null; im.src=makeFallbackCover(tTitle);};
  const nm=document.createElement('div'); nm.className='extra-game-name'; nm.textContent=tTitle;
  const src=document.createElement('div'); src.className='extra-game-name'; src.style.cssText='color:#999;font-size:10px'; src.textContent=it.source||'Catalog';
  const bt=document.createElement('div'); bt.className='extra-game-btns';
  const ob=document.createElement('button'); ob.textContent='Open'; ob.onclick=()=>fetchGame(it.url);
  const tb=document.createElement('button'); tb.textContent='Tab'; tb.onclick=()=>window.open(it.url,'_blank','noopener');
  const sb=document.createElement('button'); sb.textContent='Save'; sb.onclick=()=>{fetch(it.url+'?v='+Date.now()).then(r=>r.text()).then(h=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=(tTitle||'game').replace(/[^\w\-]+/g,'_')+'.html';document.body.appendChild(a);a.click();a.remove()}).catch(()=>alert('Download failed (CORS).'))};
  bt.append(ob,tb,sb); c.append(im,nm,src,bt); return c;
}
async function searchGamesAPI(){
  const q=(document.getElementById('gamesapiSearch')?.value||'').trim().toLowerCase();
  const st=document.getElementById('gamesapi-status'),grid=document.getElementById('gamesapi-grid');
  if(!grid)return;
  const base=(document.getElementById('gamesapiBase')?.value||'').replace(/\/+$/,'');
  grid.innerHTML=''; if(st)st.textContent='Searching games…';
  await loadFullCatalog();
  let items=Array.from(CATALOG_MASTER.values()).map(x=>({title:x.title,url:x.url,img:x.img,source:x.source}));
  if(base){
    const enc=encodeURIComponent(q);
    const routes=q?['/search?q='+enc+'&limit=100','/search?query='+enc+'&limit=100','/api/search?q='+enc,'/games?q='+enc+'&limit=100','/games?search='+enc,'/api/games?q='+enc]:['/games?limit=100','/api/games?limit=100','/games','/api/games','/list'];
    const findArr=j=>{if(Array.isArray(j))return j;if(j&&typeof j==='object'){for(const k of ['games','results','data','items','catalog','list'])if(Array.isArray(j[k]))return j[k];for(const k of Object.keys(j))if(Array.isArray(j[k]))return j[k]}return null};
    for(const p of routes){
      try{
        const r=await fetchWithTimeout(base+p,5000); if(!r.ok)continue;
        const j=await r.json(); const a=findArr(j);
        if(a&&a.length){
          a.forEach(x=>{
            const t=x.title||x.name||x.gameName||x.titleName||x.slug||'';
            let u=x.url||x.embed||x.iframe||x.link||x.src||x.path||x.file||x.playUrl||x.gameUrl||'';
            if(u&&!/^(https?:|data:|blob:|\/\/)/i.test(u)){try{u=new URL(u,base+'/').href}catch(e){}}
            if(t&&u) items.push({title:t,url:u,img:x.thumbnail||x.thumb||x.image||x.cover||'',source:'GamesAPI'});
          });
          break;
        }
      }catch(e){}
    }
  }
  if(q) items=items.filter(x=>((x.title||'').toLowerCase().includes(q)||(x.source||'').toLowerCase().includes(q)));
  const seen=new Set();
  items=items.filter(x=>{ if(!x||!x.url||seen.has(x.url)) return false; seen.add(x.url); return true; });
  if(!items.length){ if(st)st.textContent='No games found.'; return; }
  if(st)st.textContent=items.length.toLocaleString()+' games found'+(q?' for "'+q+'"':'')+' — scroll to load all, or hit Load all';
  mountIncremental(grid, items, makeCatalogCard, 120);
}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&document.activeElement&&document.activeElement.id==='gamesapiSearch')searchGamesAPI()});

// ============================================================
// MOVIES — VidLink + expanded banned words
// ============================================================
const MOVIE_BANNED_WORDS = [
  'sex','sexy','sexual','porn','porno','pornography','pornhub','xxx','nsfw','nude','nudes','naked','nudity',
  'erotic','erotica','hentai','boob','boobs','tits','titty','milf','onlyfans','stripper','strippers',
  'bdsm','fetish','orgasm','orgy','dildo','vibrator','lingerie','seduce','seduction','horny','threesome','anal','anus',
  'rape','raped','raping','rapist','incest','molest','molested','pedo','pedophile','pedophilia',
  'fuck','fucked','fucking','fucker','fuckers','motherfucker','motherfucking','shit','shits','shitty','bullshit',
  'bitch','bitches','bitchy','bastard','bastards','asshole','assholes','asses','arsehole',
  'dick','dicks','cock','cocks','pussy','pussies','cunt','cunts','twat','twats','whore','whores','slut','sluts','slutty','prick','wanker','bollocks','douche','douchebag',
  'nigger','niggers','nigga','niggas','faggot','faggots','fag','fags','tranny','trannies','retard','retards','retarded',
  'kike','spic','chink','chinks','wetback','coon','darkie','gook','raghead','towelhead',
  'cocaine','heroin','meth','methamphetamine','marijuana','cannabis','lsd','ecstasy','ketamine','fentanyl',
  'gore','gory','suicide','snuff'
];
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
function openEmbed(url){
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
  const msg = document.createElement('span');
  msg.style.cssText = 'color:#777;font-size:11px';
  msg.textContent = 'If black, hit Open in new tab.';
  const tab = document.createElement('a');
  tab.href = url; tab.target = '_blank'; tab.rel = 'noopener';
  tab.textContent = 'Open in new tab ↗';
  tab.style.cssText = 'color:#e86a10;text-decoration:none;font-weight:700;white-space:nowrap';
  bar.append(msg, tab);
  ov.append(f, loading, cb, bar);
  document.body.appendChild(ov);
  f.src = url;
  f.addEventListener('load', () => { loading.style.display = 'none'; });
  setTimeout(() => {
    if(loading.style.display !== 'none'){
      loading.textContent = 'Still loading… if black, try Open in new tab.';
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
  set('Opening VidLink — ' + (isTV ? 'TV ' : 'Movie ') + (tmdb || imdb));
  openEmbed(sources[0].url);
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
  set('Opening VidLink — ' + (isTV ? 'TV ' : 'Movie ') + id);
  openEmbed(sources[0].url);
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
    if(st)st.textContent=items.length+' results — Play opens VidLink';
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
  else if(db==='gnrunner'){document.getElementById('gnrunner-container').style.display='block';if(!gnLoaded){gnLoaded=1;document.getElementById('gnrunner-loading').style.display='block';fetch('https://cdn.jsdelivr.net/gh/freebuisness/assets@main/zones.json?t='+Date.now()).then(r=>r.json()).then(d=>{gnZones=d;document.getElementById('gnrunner-loading').style.display='none';renderGnRunner(gnZones);d.forEach(o=>{if(o.name&&o.url){const ex=o.url.startsWith('http'),u=ex?o.url:o.url.replace('{HTML_URL}',gnHtml).replace('{COVER_URL}',gnCover);CATALOG_MASTER.set('gn:'+cleanTitle(o.name,u)+'|'+u,{title:cleanTitle(o.name,u),url:u,img:o.cover?o.cover.replace('{COVER_URL}',gnCover).replace('{HTML_URL}',gnHtml):'',source:'GN-Math'})}})})}}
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
  let s=String(file||'').split('/').filter(Boolean).pop()||'';
  s=s.replace(/\.html?$/i,'').replace(/^cl/i,'').replace(/[-_]+/g,' ').replace(/([a-z])([A-Z])/g,'$1 $2').trim();
  return s.replace(/\b\w/g,c=>c.toUpperCase());
}
const TREE_CACHE_TTL=6*60*60*1000;
function treeCacheKey(rb){ return 'p2p.tree.v3.'+rb; }
async function fetchGitHubTree(repoBranch){
  const m=/^([^/]+)\/([^@]+)@(.+)$/.exec(repoBranch);
  if(!m) return null;
  const r=await fetchWithTimeout('https://api.github.com/repos/'+m[1]+'/'+m[2]+'/git/trees/'+encodeURIComponent(m[3])+'?recursive=1',12000);
  if(!r.ok) return null;
  const j=await r.json();
  if(!j||!Array.isArray(j.tree)) return null;
  return j.tree.filter(x=>x&&x.type==='blob'&&x.path).map(x=>'/'+x.path);
}
async function fetchJsDlvFiles(repoBranch){
  const r=await fetchWithTimeout('https://data.jsdelivr.com/v1/packages/gh/'+repoBranch+'?structure=flat',12000);
  if(!r.ok) return null;
  const j=await r.json();
  if(!j||!Array.isArray(j.files)) return null;
  return j.files.map(f=>f&&f.name).filter(Boolean);
}
async function fetchRepoFiles(repoBranch){
  try{
    const raw=localStorage.getItem(treeCacheKey(repoBranch));
    if(raw){
      const c=JSON.parse(raw);
      if(c&&Array.isArray(c.files)&&Date.now()-c.t<TREE_CACHE_TTL) return c.files;
    }
  }catch(e){}
  let files=null;
  try{ files=await fetchGitHubTree(repoBranch); }catch(e){}
  if(!files||!files.length){ try{ files=await fetchJsDlvFiles(repoBranch); }catch(e){} }
  if(!files) files=[];
  try{ localStorage.setItem(treeCacheKey(repoBranch), JSON.stringify({t:Date.now(),files})); }catch(e){}
  return files;
}
const COVER_NOISE=new Set(['usa','us','eu','eur','europe','world','rev','revision','version','ver','game','games','online','html5','unblocked','play','free','full','edition','cover','coverart','box','boxart','thumbnail','thumb','screenshot','poster','image','img','logo','art','offline']);
const COVER_SUFFIXES=['coverart','cover','boxart','box','thumbnail','thumb','screenshot','poster','image','img','logo','art'];
function cleanCoverToken(t){
  let out=t, changed=true;
  while(changed){
    changed=false;
    for(const suf of COVER_SUFFIXES){
      if(out.length>suf.length+2 && out.endsWith(suf)){ out=out.slice(0,-suf.length); changed=true; }
    }
  }
  return out;
}
function coverTokens(s){
  const base=String(s||'').replace(/^.*\//,'').replace(/\.[a-z0-9]{2,5}$/i,'');
  return base.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().split(/\s+/).filter(Boolean)
    .map(cleanCoverToken).filter(Boolean).filter(t=>!COVER_NOISE.has(t))
    .map(t=>t.replace(/^0+(?=\d)/,''));
}
function normKey(s){ return coverTokens(s).join(''); }
let COVER_INDEX=null;
let ZONE_COVER_MAP=null;
function buildCoverIndex(imageUrls){
  const map=new Map();
  for(const u of imageUrls){
    const base=String(u||'').split('/').pop()||'';
    if(/favicon|icon|logo|sprite|banner|background|loading|placeholder|default|no[-_]?image/i.test(base)) continue;
    const compact=normKey(base);
    if(compact.length<3||/^\d+$/.test(compact)) continue;
    if(!map.has(compact)) map.set(compact,u);
  }
  map._sorted=Array.from(map.keys()).sort();
  COVER_INDEX=map;
}
function lookupCoverMap(map, compact){
  if(!map||!compact||compact.length<3) return '';
  if(map.has(compact)) return map.get(compact);
  for(let len=compact.length-1; len>=6; len--){
    const sub=compact.slice(0,len);
    if(map.has(sub)) return map.get(sub);
  }
  const sorted=map._sorted;
  if(sorted&&sorted.length){
    let lo=0, hi=sorted.length;
    while(lo<hi){ const mid=(lo+hi)>>1; if(sorted[mid]<compact) lo=mid+1; else hi=mid; }
    if(lo<sorted.length && sorted[lo].startsWith(compact)) return map.get(sorted[lo]);
  }
  return '';
}
function findCoverForTitle(title){
  const compact=normKey(title);
  if(!compact||compact.length<3) return '';
  return lookupCoverMap(COVER_INDEX,compact) || lookupCoverMap(ZONE_COVER_MAP,compact) || '';
}
function coverForGame(title,url,img){
  if(img) return img;
  return findCoverForTitle(title)||makeFallbackCover(title);
}
function registerCatalog(url,entry){
  if(!url) return null;
  entry=entry||{};
  const prev=CATALOG_MASTER.get(url)||{};
  let title=prev.title;
  if(!title||isNumericTitle(title)){
    title=(entry.title&&!isNumericTitle(entry.title))?entry.title:cleanTitle(entry.title||prev.title,url);
  }
  const merged={
    title:title||'Game',
    url:url,
    img:(prev.img&&String(prev.img).trim())?prev.img:((entry.img&&String(entry.img).trim())?entry.img:''),
    source:entry.source||prev.source||''
  };
  CATALOG_MASTER.set(url,merged);
  return merged;
}
function addExtraGame(source,game){
  if(!source||!game||!game.url) return;
  if(!EXTRA_GAMES[source]) EXTRA_GAMES[source]=[];
  const arr=EXTRA_GAMES[source];
  const nk=normKey(game.name||game.url);
  const ex=arr.find(x=>x&&(x.url===game.url||(nk&&normKey(x.name)===nk)));
  if(ex){
    if(!ex.cover&&game.cover) ex.cover=game.cover;
    if((!ex.name||isNumericTitle(ex.name))&&game.name&&!isNumericTitle(game.name)) ex.name=game.name;
    return;
  }
  arr.push({name:game.name||titleFromUrl(game.url),cover:game.cover||'',url:game.url});
}
let fullCatalogPromise=null;
function loadFullCatalog(){
  if(fullCatalogPromise)return fullCatalogPromise;
  fullCatalogPromise=(async()=>{
    await catalogReady;
    for(const k of Object.keys(EXTRA_GAMES)){
      (EXTRA_GAMES[k]||[]).forEach(g=>{
        if(!g||!g.url) return;
        const nm=cleanTitle(g.name,g.url);
        g.name=nm;
        registerCatalog(g.url,{title:nm,img:g.cover||'',source:k});
      });
    }
    try{
      const raw='https://bitbucket.org/p2p-alt-public/p2p-emis/raw/main/GameWebSight';
      const txt=await fetchWithProxies(raw);
      const m=/EXTRA_GAMES\s*=\s*\{/.exec(txt);
      if(m){
        const start=m.index+m[0].length-1;
        let depth=0,inStr=false,quote='',esc=false,end=-1;
        for(let i=start;i<txt.length;i++){
          const ch=txt[i];
          if(inStr){ if(esc){esc=false;continue} if(ch==='\\'){esc=true;continue} if(ch===quote)inStr=false; continue; }
          if(ch==='"'||ch==="'"||ch==='`'){inStr=true;quote=ch;continue}
          if(ch==='{')depth++;
          else if(ch==='}'){depth--;if(depth===0){end=i+1;break}}
        }
        if(end>0){
          const rem=new Function('return ('+txt.slice(start,end)+')')();
          for(const k of Object.keys(rem)){
            if(Array.isArray(rem[k])){
              rem[k].forEach(g=>{
                if(!g||!g.url) return;
                const nm=cleanTitle(g.name||prettifyName(g.url),g.url);
                if(isNumericTitle(nm)&&!g.cover) return;
                registerCatalog(g.url,{title:nm,img:g.cover||'',source:k});
                addExtraGame(k,{name:nm,cover:g.cover||'',url:g.url});
              });
            }
          }
        }
      }
    }catch(e){}
    let gnMap=null;
    ZONE_COVER_MAP=new Map();
    try{
      const zr=await fetch('https://cdn.jsdelivr.net/gh/freebuisness/assets@main/zones.json?t='+Date.now(),{cache:'no-store'});
      if(zr.ok){
        const zj=await zr.json();
        gnMap=new Map();
        (Array.isArray(zj)?zj:[]).forEach(o=>{
          if(!o||!o.url) return;
          const hu=String(o.url).replace('{HTML_URL}',gnHtml).replace('{COVER_URL}',gnCover);
          const key=hu.split('/').filter(Boolean).pop()||'';
          const cover=o.cover?String(o.cover).replace('{COVER_URL}',gnCover).replace('{HTML_URL}',gnHtml):'';
          if(key) gnMap.set(key,{name:(o.name&&String(o.name).trim())||'',cover});
          if(cover&&o.name){
            const nk=normKey(o.name);
            if(nk&&nk.length>=3&&!ZONE_COVER_MAP.has(nk)) ZONE_COVER_MAP.set(nk,cover);
          }
        });
        ZONE_COVER_MAP._sorted=Array.from(ZONE_COVER_MAP.keys()).sort();
      }
    }catch(e){}
    const repos=[
      {repo:'bubbls/ugs-singlefile@main',base:'https://cdn.jsdelivr.net/gh/bubbls/ugs-singlefile@main',targets:['noah','classplay','ubg','seraph','elite','ckv'],src:'UGS'},
      {repo:'Onex558/Ultimate-games-stash-games-@main',base:'https://cdn.jsdelivr.net/gh/Onex558/Ultimate-games-stash-games-@main',targets:['nebula','elite','ckv','ubg','seraph'],src:'Ultimate'},
      {repo:'Onex558/uranium-source-@main',base:'https://cdn.jsdelivr.net/gh/Onex558/uranium-source-@main',targets:['axiom','seraph'],src:'Axiom'},
      {repo:'Onex558/Mathisfunallfiles@main',base:'https://cdn.jsdelivr.net/gh/Onex558/Mathisfunallfiles@main',targets:['axiom','classplay','ckv'],src:'MathFun'},
      {repo:'Onex558/retro-games-@main',base:'https://cdn.jsdelivr.net/gh/Onex558/retro-games-@main',targets:['ubg','ckv','axiom'],src:'Retro'},
      {repo:'freebuisness/html@main',base:'https://cdn.jsdelivr.net/gh/freebuisness/html@main',targets:['nebula','elite','noah','ckv'],src:'GN-Math'},
      {repo:'freebuisness/covers@main',base:'https://cdn.jsdelivr.net/gh/freebuisness/covers@main',targets:[],src:'Covers'}
    ];
    const allTrees=await Promise.all(repos.map(r=>fetchRepoFiles(r.repo)));
    const imageUrls=[];
    allTrees.forEach((files,idx)=>{
      const base=repos[idx].base;
      files.forEach(p=>{
        if(/\.(png|jpe?g|webp|gif|avif)$/i.test(p)){
          imageUrls.push(base+(String(p).startsWith('/')?p:'/'+p));
        }
      });
    });
    buildCoverIndex(imageUrls);
    allTrees.forEach((files,idx)=>{
      const r=repos[idx];
      if(!r.targets||!r.targets.length) return;
      files.forEach(path=>{
        if(!/\.html?$/i.test(path)) return;
        if(/\/404\.html?$/i.test(path)) return;
        const p=String(path).startsWith('/')?path:'/'+path;
        const url=r.base+p;
        const isIndex=/\/index\.html?$/i.test(p);
        let name;
        if(isIndex){
          const parts=p.split('/').filter(Boolean);
          parts.pop();
          const folder=parts.pop()||'Game';
          name=prettifyName(folder);
        }else{
          name=prettifyName(p);
        }
        let cover='';
        if(gnMap&&r.base==='https://cdn.jsdelivr.net/gh/freebuisness/html@main'){
          const baseFile=p.split('/').filter(Boolean).pop()||'';
          const hit=gnMap.get(baseFile);
          if(hit){ if(hit.name) name=hit.name; cover=hit.cover||''; }
        }
        name=cleanTitle(name,url);
        if(isNumericTitle(name)&&!cover) return;
        if(!cover) cover=findCoverForTitle(name)||'';
        const reg=registerCatalog(url,{title:name,img:cover,source:r.src});
        r.targets.forEach(t=>{
          addExtraGame(t,{name:reg?reg.title:name,cover:reg?reg.img:cover,url});
        });
      });
    });
    const active=document.querySelector('.extra-source-panel.active');
    if(active){
      const db=active.dataset.panel;
      const s=document.getElementById('extraSearch-'+db);
      renderExtraList(db,s?s.value:'');
    }
  })();
  return fullCatalogPromise;
}
function makeExtraCard(o){
  const title=cleanTitle(o.name,o.url);
  const c=document.createElement('div'); c.className='extra-game-card';
  const im=document.createElement('img'); im.loading='lazy'; im.decoding='async'; im.referrerPolicy='no-referrer';
  im.src=coverForGame(title,o.url,o.cover);
  im.onerror=()=>{im.onerror=null; im.src=makeFallbackCover(title);};
  const nm=document.createElement('div'); nm.className='extra-game-name'; nm.textContent=title;
  const bt=document.createElement('div'); bt.className='extra-game-btns';
  const ob=document.createElement('button'); ob.textContent='Open'; ob.onclick=()=>fetchGame(o.url);
  const sb=document.createElement('button'); sb.textContent='Save'; sb.onclick=()=>{fetch(o.url+'?v='+Date.now()).then(r=>r.text()).then(h=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=(title||'game').replace(/[^\w\-]+/g,'_')+'.html';document.body.appendChild(a);a.click();a.remove()}).catch(()=>alert('Download failed.'))};
  bt.append(ob,sb); c.append(im,nm,bt); return c;
}
function renderExtraList(db,query=''){
  const g=document.getElementById('extraGrid-'+db),l=document.getElementById('extraLoading-'+db);
  if(!g) return;
  if(l) l.style.display='none';
  const q=(query||'').toLowerCase().trim();
  const src=EXTRA_GAMES[db]||[];
  const filtered=q?src.filter(x=>((x.name||'').toLowerCase().includes(q))):src;
  if(!filtered.length){
    clearGridState(g);
    g.innerHTML='<div style="padding:30px 0;color:#777;font-size:13px">No games loaded for this source.</div>';
    return;
  }
  mountIncremental(g,filtered,makeExtraCard,120);
}
async function activateExtra(db){
  document.querySelectorAll('.extra-source-panel').forEach(p=>p.classList.toggle('active',p.dataset.panel===db));
  const g=document.getElementById('extraGrid-'+db),l=document.getElementById('extraLoading-'+db),s=document.getElementById('extraSearch-'+db);
  if(!g) return;
  if(l){ l.style.display='block'; l.textContent='Loading full catalog...'; }
  renderExtraList(db,s?s.value:'');
  if(s) s.oninput=()=>renderExtraList(db,s.value);
  await loadFullCatalog();
  if(l) l.style.display='none';
  renderExtraList(db,s?s.value:'');
}
loadFullCatalog();

// ============================================================
// BACKGROUND CANVAS — paste your original block here
// (aurora, particles, silk, squares, dotgrid, waves, threads,
//  lightrays, orb, hyperspeed, ripple, grid, beams, bubbles,
//  galaxy, iridescence, lightning, metaballs, plasma, sparkles,
//  starfield, tunnel, vortex, retrogrid, neonrain, darkveil,
//  liquid, synthwave, rings, off)
// ============================================================

// ============================================================
// HERO QUOTE
// ============================================================
const API_NINJAS_KEY = 'YOUR_API_NINJAS_KEY';
const QUOTE_FALLBACKS = [
  { quote: 'The road to success begins with knowing what you need to know and why', author: 'Savania China' },
  { quote: 'Always remember, success leaves clues.', author: 'John Patrick Hickey' },
  { quote: 'Goals want to realize themselves.', author: 'Zoltan Andrejkovics' },
  { quote: 'Believe in yourself and anything is possible.', author: '' }
];
function quoteFallback(){
  const f = QUOTE_FALLBACKS[Math.floor(Math.random() * QUOTE_FALLBACKS.length)];
  return '“' + f.quote + '”' + (f.author ? ' — ' + f.author : '');
}
async function loadQuote(){
  const el = document.getElementById('heroQuote');
  if(!el) return;
  el.textContent = 'Loading quote…';
  if(!API_NINJAS_KEY || API_NINJAS_KEY.includes('YOUR')){
    el.textContent = quoteFallback();
    return;
  }
  try{
    const r = await fetchWithTimeout('https://api.api-ninjas.com/v2/randomquotes', 6000, {
      headers: { 'X-Api-Key': API_NINJAS_KEY }
    });
    if(!r.ok) throw new Error('HTTP ' + r.status);
    const arr = await r.json();
    if(!Array.isArray(arr) || !arr.length || !arr[0].quote) throw new Error('empty');
    const q = arr[0];
    el.textContent = '“' + q.quote + '”' + (q.author ? ' — ' + q.author : '');
  }catch(e){
    el.textContent = quoteFallback();
  }
}
loadQuote();

// ============================================================
// TALLY OVERLAY + 5-MIN NUDGE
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
  cb.type = 'button'; cb.setAttribute('aria-label','Close'); cb.textContent = '×';
  cb.style.cssText = 'position:absolute;top:14px;right:14px;width:42px;height:42px;border:0;border-radius:50%;background:rgba(20,20,20,.95);color:#fff;font-size:27px;line-height:1;z-index:5;cursor:pointer';
  if(headline){
    const hb = document.createElement('div');
    hb.style.cssText = 'flex:0 0 auto;padding:16px 62px 14px 20px;font-family:Oxanium,sans-serif;font-size:15px;font-weight:700;letter-spacing:.03em;color:#fff;background:#120d09;border-bottom:1px solid #2a1a0c;line-height:1.45';
    hb.textContent = headline;
    wrap.appendChild(hb);
  }
  const f = document.createElement('iframe');
  f.title = 'Recommendations form'; f.src = TALLY_URL;
  f.style.cssText = 'width:100%;flex:1 1 auto;border:0;background:transparent;display:block;min-height:0';
  f.setAttribute('allowfullscreen',''); f.setAttribute('allow','autoplay; fullscreen'); f.setAttribute('frameborder','0');
  wrap.appendChild(f); wrap.appendChild(cb); ov.appendChild(wrap);
  let prevOverflow = document.body.style.overflow;
  const close = () => { window.removeEventListener('message', onMsg); document.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; ov.remove(); };
  const onMsg = e => {
    if(e.origin !== 'https://tally.so') return;
    let h = 0;
    if(typeof e.data === 'number') h = e.data;
    else if(e.data && typeof e.data === 'object'){
      if(typeof e.data.height === 'number') h = e.data.height;
      else if(typeof e.data.payload === 'number') h = e.data.payload;
    }
    if(h > 200){ wrap.style.height = Math.min(Math.max(h, 320), window.innerHeight * 0.88) + 'px'; }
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
// LIVE LEADERBOARD — Upstash Redis REST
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
function lbLocalMap(){ try{ const m = JSON.parse(localStorage.getItem(LB_LOCAL_KEY) || '{}'); return (m && typeof m === 'object') ? m : {}; } catch(e){ return {}; } }
function lbLocalSave(m){ try{ localStorage.setItem(LB_LOCAL_KEY, JSON.stringify(m)); }catch(e){} }
function lbGameId(url){
  let u = String(url || '').trim();
  try{ u = new URL(u, location.href).href; }catch(e){}
  u = u.split('#')[0].split('?')[0];
  let h = 0x811c9dc5;
  for(let i = 0; i < u.length; i++){ h ^= u.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  h >>>= 0;
  return 'g' + h.toString(16).padStart(8, '0');
}
function lbRecordPlay(url, title, img){
  if(!url) return;
  if(LB_EXCLUDE.test(url)) return;
  const id = lbGameId(url);
  const entry = (CATALOG_MASTER && CATALOG_MASTER.get) ? CATALOG_MASTER.get(url) : null;
  const t = cleanTitle(title || (entry && entry.title) || titleFromUrl(url), url);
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
  } else { lbRender(); }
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
          if(meta && meta.u) rows.push({ id, c: sc, t: cleanTitle(meta.t, meta.u), i: meta.i || '', u: meta.u });
        });
      }
    }
  }catch(e){}
  if(!rows.length){
    const m = lbLocalMap();
    rows = Object.keys(m)
      .map(id => ({ id, c: Number(m[id].c) || 0, t: cleanTitle(m[id].t, m[id].u), i: m[id].i || '', u: m[id].u || '' }))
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
    const rowTitle = cleanTitle(row.t, row.u);
    const c = document.createElement('div'); c.className = 'extra-game-card pop-card';
    const rk = document.createElement('span');
    rk.className = 'pop-rank' + (idx === 0 ? ' r1' : idx === 1 ? ' r2' : idx === 2 ? ' r3' : '');
    rk.textContent = '#' + (idx + 1);
    const im = document.createElement('img'); im.loading = 'lazy'; im.decoding = 'async'; im.referrerPolicy = 'no-referrer';
    im.src = row.i || makeFallbackCover(rowTitle);
    im.onerror = () => { im.onerror = null; im.src = makeFallbackCover(rowTitle); };
    const nm = document.createElement('div'); nm.className = 'extra-game-name'; nm.textContent = rowTitle;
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

// ============================================================
// CHAT — now opens in a cloaked about:blank tab
// ============================================================
function initChat(){
  const host = document.getElementById('p2pChat');
  if(!host) return;
  host.innerHTML =
    '<div style="max-width:1200px;margin:0 auto;padding:12px 20px;font-family:\'Oxanium\',sans-serif">' +
      '<button id="openChatBtn" class="red-button">Open Chat (cloaked)</button>' +
    '</div>';
  const btn = document.getElementById('openChatBtn');
  if(btn) btn.onclick = openChatCloaked;
}
initChat();