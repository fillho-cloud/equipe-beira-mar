/* Uso sem internet: primeiro a rede; sem resposta em 4 s, a cópia guardada. Guarda só arquivos cifrados, como estão no site.
   Os croquis e documentos (files/) entram na cópia quando são abertos pela primeira vez. */
const V='bm-a1eb245eac',FL='bm-files',FT='bm-fontes',F=["artigos.html", "assets/docs.js", "assets/fzl.js", "assets/gw.js", "assets/hub.css", "assets/hub.js", "assets/hubauth.js", "assets/hubcore.js", "assets/icon-180.png", "assets/icon-192.png", "assets/icon-512.png", "assets/orla.js", "assets/pesq.js", "assets/pesqcore.js", "check-in-seguro.html", "demandas.html", "despachos.html", "documentos.html", "emproducao.html", "index.html", "manifest.webmanifest", "ordenamento-orla.html", "painel.html", "pendencias.html", "permissionario-legal.html", "pesquisa.html", "polo-artesanal.html", "reveillon.html", "vistoria.html"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bm-')&&![V,FL,FT].includes(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const B=new URL('./',self.location).href;
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(FT).then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}));return}
 if(!u.href.startsWith(B))return;const p=u.href.slice(B.length).split(/[?#]/)[0]||'index.html';
 if(p.startsWith('files/')){e.respondWith(caches.open(FL).then(async c=>{const h=await c.match(p);if(h)return h;const n=await fetch(r);if(n.ok){await c.put(p,n.clone());const k=await c.keys();for(let i=0;i<k.length-30;i++)await c.delete(k[i])}return n}));return}
 if(!F.includes(p))return;
 e.respondWith((async()=>{const g=()=>caches.open(V).then(c=>c.match(p)),q=r.mode==='navigate'?fetch(r.url,{cache:'no-cache'}):fetch(r);
  try{const x=await Promise.race([q,new Promise(s=>setTimeout(s,4000))]);if(x&&x.ok)return x;return await g()||x||await q}catch(_){const h=await g();if(h)return h;throw _}})())});
