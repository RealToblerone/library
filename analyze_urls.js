// analyze_urls.js - Categorize all provided URLs
const urls = [
  // From user's list
  { url: "https://ltorl.github.io/openify-music/", label: "Openify Music", desc: "Music streaming frontend" },
  { url: "https://umbreonsite.vercel.app/", label: "Umbreon Site", desc: "Proxy/game hub" },
  { url: "https://iordbeerus.github.io/Umbreon-s-Unblocker/", label: "Umbreon Unblocker", desc: "Proxy/unblocker" },
  { url: "https://github.com/ltorl/openify-music", label: "Openify Music (GitHub)", desc: "Source code" },
  { url: "https://tinu.be/dbgn", label: "tinu.be shortlink", desc: "Redirect/shortlink" },
  { url: "https://realtoblerone.github.io/mugen-links/", label: "Mugen Links", desc: "Link tester for Mugen mirrors" },
  { url: "https://ltorl.github.io/knoiren-browser/", label: "Knoiren Browser", desc: "In-browser browser/proxy" },
  { url: "https://github.com/kimpky/Unblocked-VPN", label: "Unblocked VPN (GitHub)", desc: "VPN/proxy project" },
  { url: "https://unblokker.github.io/unblock/", label: "Unblokker", desc: "Proxy with login (a@gmail.com/aaaaaa)" },
  { url: "javascript:(function(){var url=\"https://492.primebuildings.bg\";var win=window.open();win.document.body.style.margin=\"0\";win.document.body.style.height=\"100vh\";var iframe=win.document.createElement(\"iframe\");iframe.style.border=\"none\";iframe.style.width=\"100%\";iframe.style.height=\"100%\";iframe.style.margin=\"0\";iframe.src=url;win.document.body.appendChild(iframe);})();", label: "PrimeBuildings Bookmarklet", desc: "Bookmarklet iframe loader" },
  { url: "https://492.primebuildings.bg/", label: "PrimeBuildings", desc: "Game/proxy site" },
  { url: "https://flamed.onrender.com/", label: "Flamed", desc: "Render-hosted proxy/game" },
  { url: "https://mesotracker.github.io/MesoW3b/", label: "MesoW3b", desc: "Proxy/browser" },
  { url: "https://3kh0.github.io/ext-remover/", label: "3kh0 Ext Remover", desc: "Extension remover tool" },
  { url: "https://sites.google.com/view/pearsite1/home", label: "Pear Site", desc: "Google Sites hub" },
  { url: "https://unblocked-finder143.github.io/Unblocked-Finder/", label: "Unblocked Finder", desc: "Game finder (pass: Unblocked143!!)" },
  { url: "javascript:(function(){['', '-ms-', '-webkit-', '-o-', '-moz-'].map(function(prefix){Array.prototype.slice.call(document.querySelectorAll('div,p,span,img,a,body')).map(function(el){el.style[prefix + 'transform'] = 'rotate(' + (Math.floor(Math.random() * 3) - 1) + 'deg)';});});}())", label: "Chaos Bookmarklet", desc: "Visual glitch bookmarklet" },
  { url: "https://noahsamazingtutoringhelp.github.io/Noahs-Calculus-Tutor/", label: "Noah's Calculus Tutor", desc: "Educational tool" },
  { url: "https://theexpie.github.io/Osama/", label: "Osama", desc: "Game/proxy hub" },
  { url: "https://tflanigan-bit.github.io/unblock-your-heart-for-me/", label: "Unblock Your Heart", desc: "Proxy/game hub" },
  { url: "https://github.com/ZarpVPN/Zarp", label: "ZarpVPN (GitHub)", desc: "VPN project" },
  { url: "https://tflix.stream/", label: "Tflix", desc: "Streaming site" },

  // Mugen URLs (from mugen-links)
  { url: "https://subaruclass.s3.amazonaws.com/index.html", label: "Subaru Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://echidnaclass.s3.amazonaws.com/index.html", label: "Echidna Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://petraclass.s3.amazonaws.com/index.html", label: "Petra Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://cruschclass.s3.amazonaws.com/index.html", label: "Crusch Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://garfielclass.s3.amazonaws.com/index.html", label: "Garfiel Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://anastasiaclass.s3.amazonaws.com/index.html", label: "Anastasia Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://fredericaclass.s3.amazonaws.com/index.html", label: "Frederica Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://wilhelmclass.s3.amazonaws.com/index.html", label: "Wilhelm Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://priscillaclass.s3.amazonaws.com/index.html", label: "Priscilla Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://juliusclass.s3.amazonaws.com/index.html", label: "Julius Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://emiliaclass.s3.amazonaws.com/index.html", label: "Emilia Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://remclass.s3.amazonaws.com/index.html", label: "Rem Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://beatriceclass.s3.amazonaws.com/index.html", label: "Beatrice Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://reinhardclass.s3.amazonaws.com/index.html", label: "Reinhard Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://roswaalclass.s3.amazonaws.com/index.html", label: "Roswaal Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://meiliclass.s3.amazonaws.com/index.html", label: "Meili Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://satellaclass.s3.amazonaws.com/index.html", label: "Satella Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://minervaclass.s3.amazonaws.com/index.html", label: "Minerva Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://typhonclass.s3.amazonaws.com/index.html", label: "Typhon Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://daphneclass.s3.amazonaws.com/index.html", label: "Daphne Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://sekhmetclass.s3.amazonaws.com/index.html", label: "Sekhmet Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://theresiaclass.s3.amazonaws.com/index.html", label: "Theresia Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://flugelclass.s3.amazonaws.com/index.html", label: "Flugel Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://volcanicaclass.s3.amazonaws.com/index.html", label: "Volcanica Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://aldebaranclass.s3.amazonaws.com/index.html", label: "Aldebaran Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://halibelclass.s3.amazonaws.com/index.html", label: "Halibel Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://clindclass.s3.amazonaws.com/index.html", label: "Clind Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://ricardoclass.s3.amazonaws.com/index.html", label: "Ricardo Class", desc: "Mugen mirror - Re:Zero theme", category: "mugen" },
  { url: "https://d3q3l5wf7ldohy.cloudfront.net/", label: "CloudFront #1", desc: "Mugen mirror - CloudFront", category: "mugen" },
  { url: "https://d2xrh68ud4bb3q.cloudfront.net/", label: "CloudFront #2", desc: "Mugen mirror - CloudFront", category: "mugen" },
  { url: "https://d269xpq1fibjxx.cloudfront.net/", label: "CloudFront #3", desc: "Mugen mirror - CloudFront", category: "mugen" },
  { url: "https://d2ktw7ip1fxgj1.cloudfront.net/", label: "CloudFront #4", desc: "Mugen mirror - CloudFront", category: "mugen" },
  { url: "https://gojoclass.s3.amazonaws.com/index.html", label: "Gojo Class", desc: "Mugen mirror - JJK theme", category: "mugen" },
  { url: "https://yujiclass.s3.amazonaws.com/index.html", label: "Yuji Class", desc: "Mugen mirror - JJK theme", category: "mugen" },
  { url: "https://megumiclass.s3.amazonaws.com/index.html", label: "Megumi Class", desc: "Mugen mirror - JJK theme", category: "mugen" },
  { url: "https://nobaraclass.s3.amazonaws.com/index.html", label: "Nobara Class", desc: "Mugen mirror - JJK theme", category: "mugen" },
  { url: "https://sukunaclass.s3.amazonaws.com/index.html", label: "Sukuna Class", desc: "Mugen mirror - JJK theme", category: "mugen" },
  { url: "https://nanamiclass.s3.amazonaws.com/index.htm", label: "Nanami Class", desc: "Mugen mirror - JJK theme", category: "mugen" },
  { url: "https://tojiclass.s3.amazonaws.com/index.html", label: "Toji Class", desc: "Mugen mirror - JJK theme", category: "mugen" },
  { url: "https://getoclass.s3.amazonaws.com/index.html", label: "Geto Class", desc: "Mugen mirror - JJK theme", category: "mugen" },
  { url: "https://yutaclass.s3.amazonaws.com/index.html", label: "Yuta Class", desc: "Mugen mirror - JJK theme", category: "mugen" },

  // b-cdn.net URLs (from crax)
  { url: "https://urbanpass.b-cdn.net/#home", label: "Urban Pass", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://camproom.b-cdn.net/#home", label: "Camp Room", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://northeast-prairie.b-cdn.net/#home", label: "Northeast Prairie", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://meadowzenith.b-cdn.net/#home", label: "Meadow Zenith", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://alpineportal.b-cdn.net/#home", label: "Alpine Portal", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://rootline.b-cdn.net/#home", label: "Rootline", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://north-forge.b-cdn.net/#home", label: "North Forge", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://stillriver48.b-cdn.net/#home", label: "Still River 48", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://quarry-line.b-cdn.net/#home", label: "Quarry Line", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://southwestwillow79.b-cdn.net/#home", label: "Southwest Willow 79", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://polar-spring.b-cdn.net/", label: "Polar Spring", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://hillside-cape.b-cdn.net/", label: "Hillside Cape", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://rosyprairie.b-cdn.net/", label: "Rosy Prairie", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://ivy-box.b-cdn.net/", label: "Ivy Box", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://starklotus.b-cdn.net/", label: "Stark Lotus", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://stone-point.b-cdn.net/", label: "Stone Point", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://rock-web.b-cdn.net/", label: "Rock Web", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://high-tree.b-cdn.net/", label: "High Tree", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://covenet.b-cdn.net/", label: "Covenet", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://wood-studio.b-cdn.net/", label: "Wood Studio", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://deeptrail75.b-cdn.net/", label: "Deep Trail 75", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://falconline.b-cdn.net/", label: "Falconline", desc: "b-cdn.net mirror - TESTED WORKING", category: "bcdn" },
  { url: "https://deltastorm.b-cdn.net/", label: "Delta Storm", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://hillside-bolt.b-cdn.net/", label: "Hillside Bolt", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://riverside-raven.b-cdn.net/", label: "Riverside Raven", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://spruce-line.b-cdn.net/", label: "Spruce Line", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://evenglen.b-cdn.net/", label: "Even Glen", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://enginestack.b-cdn.net/", label: "Engine Stack", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://woodland-finch.b-cdn.net/", label: "Woodland Finch", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://hillside-zenith.b-cdn.net/", label: "Hillside Zenith", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://campforge.b-cdn.net/", label: "Camp Forge", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://aethereeris.b-cdn.net/", label: "Aethereeris", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://horizonweb.b-cdn.net/", label: "Horizon Web", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://even-vista.b-cdn.net/", label: "Even Vista", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://east-nexus.b-cdn.net/", label: "East Nexus", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://tidal-horizon.b-cdn.net/", label: "Tidal Horizon", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://outervault.b-cdn.net/", label: "Outer Vault", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://rising-snow.b-cdn.net/", label: "Rising Snow", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://easthedge.b-cdn.net/", label: "East Hedge", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://canyonraven.b-cdn.net/", label: "Canyon Raven", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://canyon-bloom.b-cdn.net/", label: "Canyon Bloom", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://deltabeam.b-cdn.net/", label: "Delta Beam", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://gilded-bridge48.b-cdn.net/", label: "Gilded Bridge 48", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://seaside-star.b-cdn.net/", label: "Seaside Star", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://quickpond.b-cdn.net/", label: "Quick Pond", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://northeast-sun.b-cdn.net/", label: "Northeast Sun", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://highlandtrail.b-cdn.net/", label: "Highland Trail", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://crow-zone.b-cdn.net/", label: "Crow Zone", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://midslate.b-cdn.net/", label: "Mid Slate", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://plain-wave.b-cdn.net/", label: "Plain Wave", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://smartcanyon.b-cdn.net/", label: "Smart Canyon", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://amberanchor.b-cdn.net/", label: "Amber Anchor", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://indigomeadow.b-cdn.net/", label: "Indigo Meadow", desc: "b-cdn.net mirror", category: "bcdn" },
  { url: "https://coastal-ledge.b-cdn.net/", label: "Coastal Ledge", desc: "b-cdn.net mirror", category: "bcdn" },
];

console.log(`Total entries: ${urls.length}`);

// Auto-categorize
const cats = {};
for (const u of urls) {
  let cat = u.category;
  if (!cat) {
    if (u.url.includes('github.io') || u.url.includes('github.com')) cat = 'github-pages';
    else if (u.url.includes('vercel.app')) cat = 'vercel';
    else if (u.url.includes('render.com')) cat = 'render';
    else if (u.url.includes('b-cdn.net')) cat = 'bcdn';
    else if (u.url.includes('s3.amazonaws.com') || u.url.includes('cloudfront.net')) cat = 'mugen';
    else if (u.url.startsWith('javascript:')) cat = 'bookmarklet';
    else if (u.url.includes('tinu.be')) cat = 'shortlink';
    else if (u.url.includes('sites.google.com')) cat = 'google-sites';
    else cat = 'other';
  }
  if (!cats[cat]) cats[cat] = [];
  cats[cat].push(u);
}

for (const [cat, arr] of Object.entries(cats)) {
  console.log(`${cat}: ${arr.length}`);
}

const fs = require('fs');
fs.writeFileSync('C:\\Users\\tobym\\Documents\\library\\catalog.json', JSON.stringify(cats, null, 2));
console.log('\nWritten catalog.json');