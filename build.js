const fs = require("fs");
const catalog = JSON.parse(fs.readFileSync("C:\\Users\\tobym\\Documents\\library\\catalog.json", "utf8"));

const allEntries = [];
for (const [cat, arr] of Object.entries(catalog)) {
  for (const entry of arr) {
    allEntries.push({ ...entry, category: cat });
  }
}

console.log("Building library with", allEntries.length, "entries");

const entriesJSON = JSON.stringify(allEntries, null, 2);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Library \u2014 Universal Portal</title>
<style>
  :root{
    --bg:#050508; --panel:#0f111a; --panel2:#151826; --border:#23273b;
    --text:#e8eaef; --muted:#8a8fa5; --accent:#7c5cff; --accent2:#00d4ff;
    --ok:#22d37a; --fail:#ff4d5e; --blocked:#ff9f43; --pending:#ffd93d;
    --shadow:0 12px 48px rgba(0,0,0,.5);
    --save:#7c5cff; --game:#00d4ff; --proxy:#ff6b6b; --tool:#a855f7;
  }
  *{box-sizing:border-box}
  html,body{margin:0;padding:0}
  body{
    font-family:"Segoe UI",system-ui,-apple-system,BlinkMacSystemFont,sans-serif;
    background:
      radial-gradient(1400px 700px at 15% -10%, rgba(124,92,255,.14), transparent 60%),
      radial-gradient(1100px 600px at 85% 0%, rgba(0,212,255,.10), transparent 55%),
      linear-gradient(180deg,#050508,#0a0b12);
    color:var(--text); min-height:100vh; padding:24px 20px 100px; max-width:1400px; margin:0 auto;
    overflow-x:hidden;
  }
  a{color:var(--accent2);text-decoration:none} a:hover{text-decoration:underline}

  /* PASSWORD OVERLAY */
  #lockOverlay{
    position:fixed;inset:0;z-index:100;background:var(--bg);
    display:flex;align-items:center;justify-content:center;
  }
  #lockOverlay.hidden{display:none}
  .lockCard{text-align:center;padding:48px 32px;background:var(--panel);border:1px solid var(--border);
    border-radius:20px;box-shadow:var(--shadow);width:100%;max-width:420px}
  .lockCard h2{margin:0 0 8px;color:#fff;font-size:22px;letter-spacing:.5px}
  .lockCard p{color:var(--muted);font-size:13px;margin-bottom:26px}
  .lockCard input{width:100%;padding:14px 16px;border-radius:10px;border:1px solid var(--border);
    background:var(--panel2);color:var(--text);font-size:16px;text-align:center;letter-spacing:2px;margin-bottom:20px}
  .lockCard input:focus{outline:2px solid var(--accent);border-color:transparent}
  .lockCard .err{color:var(--fail);font-size:12px;margin-bottom:16px;display:none}
  .lockCard button{width:100%;padding:14px;border-radius:10px;border:none;background:linear-gradient(135deg,var(--accent),#5b3fd6);
    color:#fff;font-weight:700;font-size:15px;cursor:pointer;transition:transform .1s}
  .lockCard button:hover{transform:translateY(-1px)}
  .lockCard button:active{transform:scale(.98)}

  header{margin-bottom:24px}
  h1{font-size:clamp(24px,4vw,34px);margin:0 0 6px;background:linear-gradient(90deg,#fff,#b7a8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
  .sub{color:var(--muted);font-size:14px}
  .badge{display:inline-block;padding:2px 10px;border-radius:20px;font-size:11px;font-weight:700;
    background:rgba(124,92,255,.15);color:#cabfff;border:1px solid rgba(124,92,255,.35);margin-left:8px}

  /* FILTER BAR */
  .filters{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:18px}
  .search{flex:1;min-width:220px;padding:11px 16px;border-radius:10px;border:1px solid var(--border);
    background:var(--panel);color:var(--text);font-size:14px}
  .search:focus{outline:2px solid var(--accent);border-color:transparent}
  .chip{padding:7px 14px;border-radius:20px;cursor:pointer;border:1px solid var(--border);
    background:var(--panel);color:var(--muted);font-size:13px;font-weight:600;user-select:none;transition:all .15s}
  .chip:hover{color:var(--text);border-color:#353a52}
  .chip.active{background:var(--accent);border-color:transparent;color:#fff;box-shadow:0 0 20px rgba(124,92,255,.4)}
  .chip .c{opacity:.7;font-weight:500;margin-left:6px}

  /* STATS */
  .stats{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px}
  .stat{flex:1;min-width:110px;padding:14px 16px;background:var(--panel);border:1px solid var(--border);
    border-radius:12px}
  .stat .n{font-size:20px;font-weight:800;display:block;line-height:1.1}
  .stat .l{font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:.6px;margin-top:4px}
  .stat.ok .n{color:var(--ok)} .stat.fail .n{color:var(--fail)}
  .stat.savegame .n{color:var(--save)} .stat.game .n{color:var(--game)}
  .stat.proxy .n{color:var(--proxy)} .stat.tool .n{color:var(--tool)}

  /* GRID */
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}
  .card{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:16px;
    position:relative;overflow:hidden;transition:all .2s;cursor:pointer}
  .card:hover{border-color:#353a52;transform:translateY(-2px);box-shadow:var(--shadow)}
  .card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px}
  .card.mugen::before{background:linear-gradient(90,#7c5cff,#00d4ff)}
  .card.bcdn::before{background:linear-gradient(90,#00d4ff,#00ffd4)}
  .card.github-pages::before{background:linear-gradient(90,#ff6b6b,#ffd93d)}
  .card.vercel::before{background:linear-gradient(90,#000,#fff)}
  .card.render::before{background:linear-gradient(90,#ff6b6b,#000)}
  .card.bookmarklet::before{background:linear-gradient(90,#a855f7,#ec4899)}
  .card.other::before{background:linear-gradient(90,#8a8fa5,#4b5563)}
  .card.google-sites::before{background:linear-gradient(90,#4285f4,#db4437)}
  .card.shortlink::before{background:linear-gradient(90,#0ea5e9,#3b82f6)}
  .card.savegame::after{content:"\u{1F3AE} Save";position:absolute;top:10px;right:10px;font-size:10px;background:rgba(124,92,255,.2);color:#cabfff;padding:2px 6px;border-radius:6px;border:1px solid rgba(124,92,255,.4)}
  .card.game::after{content:"\u{1F3B2} Game";position:absolute;top:10px;right:10px;font-size:10px;background:rgba(0,212,255,.2);color:#7fe7ff;padding:2px 6px;border-radius:6px;border:1px solid rgba(0,212,255,.4)}
  .card.proxy::after{content:"\u{1F6E0} Proxy";position:absolute;top:10px;right:10px;font-size:10px;background:rgba(255,107,107,.2);color:#ffa8a8;padding:2px 6px;border-radius:6px;border:1px solid rgba(255,107,107,.4)}
  .card.tool::after{content:"\u{1F4BB} Tool";position:absolute;top:10px;right:10px;font-size:10px;background:rgba(168,85,247,.2);color:#d8b4fe;padding:2px 6px;border-radius:6px;border:1px solid rgba(168,85,247,.4)}
  .card.github::after{content:"\u{1F4BB} Source";position:absolute;top:10px;right:10px;font-size:10px;background:rgba(255,255,255,.1);color:#c9d1d9;padding:2px 6px;border-radius:6px;border:1px solid rgba(255,255,255,.2)}
  .card h3{margin:0 0 4px;font-size:16px;font-weight:700}
  .card .host{font-family:ui-monospace,monospace;font-size:11px;color:var(--muted);margin-bottom:6px;word-break:break-all}
  .card .desc{font-size:12.5px;color:var(--muted);line-height:1.4;margin-bottom:10px}
  .card .tags{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
  .card .tag{font-size:9px;padding:2px 7px;border-radius:10px;background:rgba(255,255,255,.05);color:var(--muted);border:1px solid rgba(255,255,255,.1)}
  .card .openrow{display:flex;gap:8px}
  .card .openrow button{flex:1;padding:8px 12px;border-radius:8px;border:none;font-size:12px;font-weight:700;cursor:pointer;transition:all .15s}
  .card .openrow .go{background:linear-gradient(135deg,var(--accent),#5b3fd6);color:#fff}
  .card .openrow .go:hover{filter:brightness(1.08)}
  .card .openrow .test{background:var(--panel2);border:1px solid var(--border);color:var(--text)}
  .card .openrow .test:hover{border-color:var(--accent2);color:var(--accent2)}

  .empty{grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--muted)}

  /* TOAST */
  .toast{position:fixed;bottom:26px;left:50%;transform:translateX(-50%) translateY(120px);
    background:#151826;border:1px solid var(--border);color:var(--text);padding:12px 22px;border-radius:12px;
    font-size:13px;font-weight:600;box-shadow:var(--shadow);transition:transform .3s cubic-bezier(.2,.8,.2,1);z-index:50;max-width:90vw}
  .toast.show{transform:translateX(-50%) translateY(0)}
  .toast b{color:var(--accent2)}

  /* SAVE GAME INDICATOR */
  .save-indicator{position:fixed;top:20px;right:20px;background:var(--panel);border:1px solid var(--accent);
    color:#cabfff;padding:8px 14px;border-radius:8px;font-size:11px;font-weight:700;z-index:40;transform:translateY(-100px);transition:transform .3s}
  .save-indicator.visible{transform:translateY(0)}
  .save-indicator .dot{display:inline-block;width:7px;height:7px;background:var(--ok);border-radius:50%;margin-right:6px;animation:pulse 2s infinite}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}

  .hint{font-size:11px;color:#565b74;margin-top:20px;font-family:ui-monospace,monospace;line-height:1.7}
  .hint kbd{background:#1a1d2b;border:1px solid #2a2e42;padding:2px 6px;border-radius:4px;color:var(--accent2)}
  @media(max-width:640px){.chip{font-size:11px;padding:6px 10px} .card .openrow button{font-size:11px}}
</style>
</head>
<body>

  <!-- Password Gate -->
  <div id="lockOverlay">
    <div class="lockCard">
      <h2>Library Access</h2>
      <p>Enter the portal code to continue</p>
      <div class="err" id="lockErr">Incorrect code</div>
      <input type="password" id="lockInput" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022">
      <button id="lockBtn">Enter</button>
    </div>
  </div>

  <header style="display:none" id="mainHeader">
    <h1>Library <span class="badge" id="topCount">0 sites</span></h1>
    <p class="sub">Universal portal \u2014 games, proxies, tools &amp; mirrors. Save-game sync enabled.</p>
  </header>

  <div class="filters" id="filters" style="display:none">
    <input class="search" id="search" placeholder="Search sites, hosts, categories\u2026">
    <div class="chip active" data-cat="all">All <span class="c" id="chipAll">0</span></div>
  </div>

  <div class="stats" id="stats" style="display:none"></div>

  <div class="grid" id="grid"></div>
  <div class="empty" id="empty" style="display:none">No matching sites.</div>

  <div class="hint" id="hint" style="display:none">
    <kbd>Space</kbd> Open random &nbsp; <kbd>/</kbd> Search &nbsp; <kbd>S</kbd> Save state &nbsp; <kbd>L</kbd> Load state
  </div>

  <div class="toast" id="toast"></div>
  <div class="save-indicator" id="saveIndicator"><span class="dot"></span>Saved</div>

<script>
const ENTRIES = ${entriesJSON};
const LOCK_CODE = "556223";

const $ = (id)=>document.getElementById(id);
const overlay = $("lockOverlay");
const input = $("lockInput");
const err = $("lockErr");
const btn = $("lockBtn");

let isUnlocked = false;
let entries = ENTRIES.map(e=>({...e,status:"pending",detail:"",time:"",visited:false}));
let activeCat="all";
let query="";

// ---------- Password gate ----------
function unlock(){
  if(input.value===LOCK_CODE){
    isUnlocked=true;
    overlay.classList.add("hidden");
    $("mainHeader").style.display="";
    $("filters").style.display="";
    $("stats").style.display="";
    $("grid").style.display="grid";
    $("hint").style.display="";
    render();
    saveState();
    showSaveIndicator();
  } else {
    err.style.display="block";
    input.value="";
    input.focus();
    setTimeout(()=>err.style.display="none",1800);
  }
}
btn.onclick=unlock;
input.onkeypress=(e)=>{ if(e.key==="Enter") unlock(); };
input.oninput=()=>{ err.style.display="none"; };

// ---------- Save-game / state sync ----------
function saveState(){
  try{
    const payload={
      activeCat, query,
      entries: entries.map(e=>({url:e.url,status:e.status,detail:e.detail,time:e.time,visited:e.visited}))
    };
    localStorage.setItem("library-v1", JSON.stringify(payload));
  }catch{}
}
function loadState(){
  try{
    const s=JSON.parse(localStorage.getItem("library-v1")||"null");
    if(!s) return;
    if(typeof s.activeCat==="string") activeCat=s.activeCat;
    if(typeof s.query==="string") query=s.query;
    if(Array.isArray(s.entries)){
      const m=new Map(s.entries.map(e=>[e.url,e]));
      entries=entries.map(e=>{const o=m.get(e.url);return o?{...e,...o}:e;});
    }
  }catch{}
}
let saveT;
function showSaveIndicator(){
  const ind=$("saveIndicator"); ind.classList.add("visible");
  clearTimeout(saveT); saveT=setTimeout(()=>ind.classList.remove("visible"),1500);
}

// ---------- Classification ----------
function classify(e){
  const u=e.url.toLowerCase();
  let kind="other", tags=[];
  if(u.includes("github.io")||u.includes("github.com")) kind="github-pages";
  else if(u.includes("vercel.app")) kind="vercel";
  else if(u.includes("render.com")) kind="render";
  else if(u.includes("b-cdn.net")) kind="bcdn";
  else if(u.includes("s3.amazonaws.com")||u.includes("cloudfront.net")) kind="mugen";
  else if(u.startsWith("javascript:")) kind="bookmarklet";
  else if(u.includes("tinu.be")) kind="shortlink";
  else if(u.includes("sites.google.com")) kind="google-sites";
  else kind="other";

  // Game detection
  if(u.includes("tflix")||u.includes("openify")||u.includes("mugen")||u.includes("game")||u.includes("unblock")) tags.push("game");
  // Proxy detection
  if(u.includes("unblock")||u.includes("proxy")||u.includes("vpn")||u.includes("browser")||u.includes("unblokker")||u.includes("zarp")) tags.push("proxy");
  // Tool detection
  if(u.includes("remover")||u.includes("finder")||u.includes("tutor")||u.includes("bookmarklet")||u.includes("shortlink")) tags.push("tool");
  // Save game heuristic: github.io / vercel / render sites can persist via localStorage
  if(kind==="github-pages"||kind==="vercel"||kind==="render") tags.push("savegame");

  return {kind,tags};
}

// ---------- Render ----------
function renderChips(){
  const box=document.createDocumentFragment();
  const mk=(label,val,n,extra)=>{
    const d=document.createElement("div");
    d.className="chip "+(val)+(activeCat===val?" active":"");
    d.innerHTML=label+(n!=null?" <span class=\"c\">"+n+"</span>":"")+(extra||"");
    d.onclick=()=>{activeCat=val;render();saveState();};
    box.appendChild(d);
  };
  const counts={};
  for(const e of entries) counts[e.category]=(counts[e.category]||0)+1;
  mk("All","all",entries.length);
  for(const cat of Object.keys(counts)){
    const cls=classify({url:entries.find(e=>e.category===cat)?.url||""});
    mk(cat.charAt(0).toUpperCase()+cat.slice(1),cat,counts[cat], cls.kind==="mugen"?" <span style=\"color:#cabfff\">(S3/CF)</span>": cls.kind==="bcdn"?" <span style=\"color:#7fe7ff\">(b-cdn)</span>":"");
  }
  $("filters").appendChild(box);
}

function render(){
  const clsAll=classify({url:""});
  const filtered=entries.filter(e=>{
    if(activeCat!=="all"&&e.category!==activeCat) return false;
    if(query){
      const q=query.toLowerCase();
      if(!(e.label.toLowerCase().includes(q)||e.host.toLowerCase().includes(q)||e.category.includes(q)||(e.desc||"").toLowerCase().includes(q))) return false;
    }
    return true;
  });
  const grid=$("grid"); grid.innerHTML="";
  const counts={ok:0,fail:0,blocked:0,pending:0,savegame:0,game:0,proxy:0,tool:0};
  for(const e of entries){ const cl=classify(e); counts[e.status]=(counts[e.status]||0)+1; if(cl.tags.includes("savegame"))counts.savegame++; if(cl.tags.includes("game"))counts.game++; if(cl.tags.includes("proxy"))counts.proxy++; if(cl.tags.includes("tool"))counts.tool++; }
  $("sTotal"&&0);
  // stat chips are in header; update via custom ids
  document.querySelectorAll(".stat").forEach(s=>s.remove());
  const statBox=document.createElement("div"); statBox.className="stats";
  const statRow=[{k:"total",n:entries.length,l:"Total"},{k:"ok",n:counts.ok,l:"OK",cls:"ok"},{k:"fail",n:counts.fail,l:"Failed",cls:"fail"},{k:"savegame",n:counts.savegame,l:"Save Game",cls:"savegame"},{k:"game",n:counts.game,l:"Games",cls:"game"},{k:"proxy",n:counts.proxy,l:"Proxies",cls:"proxy"}];
  statRow.forEach(({k,n,l,cls=""})=>{
    const s=document.createElement("div"); s.className="stat "+(cls||""); s.innerHTML="<span class=\"n\" id=\"s"+k+"\">"+n+"</span><span class=\"l\">"+l+"</span>"; statBox.appendChild(s);
  });
  $("filters").after(statBox);
  $("topCount").textContent=entries.length+" sites";
  $("search").value=query;

  if(filtered.length===0){$("empty").style.display="block";return;}
  $("empty").style.display="none";

  const frag=document.createDocumentFragment();
  filtered.forEach((e)=>{
    const cl=classify(e);
    const tr=document.createElement("div"); tr.className="card "+cl.kind+(e.status!=="pending"?" ":"")+(e.visited?" visited":"");
    let statusHTML="<span style=\"color:var(--muted);font-size:11px\">Untested</span>";
    if(e.status==="ok") statusHTML="<span style=\"color:var(--ok)\">\u2713 OK</span>";
    else if(e.status==="fail") statusHTML="<span style=\"color:var(--fail)\">\u2717 Fail</span>";
    else if(e.status==="blocked") statusHTML="<span style=\"color:var(--blocked)\">!\u00a0Blocked</span>";
    const tagHTML=cl.tags.map(t=>"<span class=\"tag\">"+t+"</span>").join("");
    tr.innerHTML=
      "<div class=\"host\">"+e.host+"</div>"+
      "<h3>"+e.label+"</h3>"+
      "<div class=\"desc\">"+(e.desc||"")+"</div>"+
      "<div class=\"tags\">"+tagHTML+"</div>"+
      "<div style=\"margin:8px 0;font-size:11px;color:var(--muted)\">"+statusHTML+"</div>"+
      "<div class=\"openrow\">"+
      "<button class=\"go\" data-url=\""+e.url+"\">Open</button>"+
      "<button class=\"test\" data-url=\""+e.url+"\">Test</button>"+
      "</div>";
    frag.appendChild(tr);
  });
  grid.appendChild(frag);
  grid.querySelectorAll(".go").forEach(b=>{b.onclick=()=>{const u=b.dataset.url; if(u.startsWith("javascript:")){eval(u.replace(/^javascript:/,""));}else{window.open(u,"_blank","noopener,noreferrer");} entries.find(e=>e.url===u).visited=true; saveState(); showSaveIndicator(); toast("Opened <b>"+b.closest(".card").querySelector("h3").textContent+"</b>");};});
  grid.querySelectorAll(".test").forEach(b=>{b.onclick=()=>{const u=b.dataset.url; testOne(entries.find(e=>e.url===u));};});
}

function toast(msg){const t=$("toast");t.innerHTML=msg;t.classList.add("show");clearTimeout(window.toastT);window.toastT=setTimeout(()=>t.classList.remove("show"),2200);}

// ---------- Testing ----------
async function testOne(r){
  const t0=performance.now();
  try{
    let res=await fetch(r.url,{method:"HEAD",mode:"cors",cache:"no-cache"});
    if(res.status===405) res=await fetch(r.url,{method:"GET",mode:"cors",cache:"no-cache"});
    const ms=(performance.now()-t0).toFixed(0)+"ms";
    if(res.ok){r.status="ok";r.detail=res.status+" "+res.statusText;r.time=ms;}
    else if(res.status===403||res.status===401){r.status="blocked";r.detail=res.status+" Forbidden";r.time=ms;}
    else {r.status="fail";r.detail=res.status+" "+(res.statusText||"");r.time=ms;}
  }catch(err){
    const m=err.message||""; r.status=/Failed to fetch|network|cors/i.test(m)?"blocked":"fail"; r.detail=m.slice(0,60); r.time=(performance.now()-t0).toFixed(0)+"ms";
  }
  render(); saveState(); showSaveIndicator();
}
async function runTests(list){for(const r of list){await testOne(r);}}

// ---------- Events ----------
$("search").oninput=(e)=>{query=e.target.value;render();saveState();};
document.addEventListener("keydown",(e)=>{
  if(!isUnlocked) return;
  const tag=e.target.tagName; if(tag==="INPUT"||tag==="TEXTAREA") return;
  if(e.code==="Space"){e.preventDefault(); const pool=entries.filter(e=>activeCat==="all"||e.category===activeCat); if(pool.length){const c=pool[Math.floor(Math.random()*pool.length)]; if(c.url.startsWith("javascript:")){eval(c.url.replace(/^javascript:/,""));}else{window.open(c.url,"_blank","noopener,noreferrer");} c.visited=true; saveState(); toast("Opened <b>"+c.label+"</b>");}}
  else if(e.code==="Slash"){e.preventDefault();$("search").focus();}
  else if(e.code==="KeyS"){saveState(); toast("State saved"); showSaveIndicator();}
  else if(e.code==="KeyL"){loadState(); render(); toast("State loaded");}
});

// ---------- Init ----------
loadState();
render();
</script>
</body>
</html>
`;

fs.writeFileSync("C:\\Users\\tobym\\Documents\\library\\index.html", html, "utf8");
console.log("Wrote library index.html", html.length, "bytes");
