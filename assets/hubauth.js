(function(){var K='bm-hub-pw',G='bm-hub-g',E='bm-hub-e',pend=null,pende=null,memo={};
var SS=function(){var a=[];try{a.push(localStorage)}catch(e){}try{a.push(sessionStorage)}catch(e){}return a};
var get=function(k){try{return localStorage.getItem(k)||sessionStorage.getItem(k)}catch(e){return null}};
window.HUBPW=function(){return get(K)};
window.HUBG=function(){return get(G)};
window.HUBE=function(){return get(E)};
window.HUBSET=function(p,rem){try{SS().forEach(function(s){s.removeItem(K);s.removeItem(G);s.removeItem(E)});var s=rem?localStorage:sessionStorage;s.setItem(K,p);if(pend)s.setItem(G,pend);if(pende)s.setItem(E,pende)}catch(e){}};
window.HUBOUT=function(){try{SS().forEach(function(s){s.removeItem(K);s.removeItem(G);s.removeItem(E)})}catch(e){}};
var u8=function(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})};
var b64=function(a){return btoa(String.fromCharCode.apply(null,new Uint8Array(a)))};
async function kek(p,s,n){var k=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt:u8(s),iterations:n,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['decrypt'])}
async function imp(raw){return crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt'])}
async function dec(k,e){return crypto.subtle.decrypt({name:'AES-GCM',iv:u8(e.i)},k,u8(e.c))}
/* senha de gestão (erasmo-…/aline-…): abre o cofre e devolve a senha da equipe; qualquer outra senha volta igual */
window.HUBTRY=async function(p){p=String(p||'').trim();if(p in memo){return memo[p]}var r=p;pend=null;pende=null;
 if(window.BMG&&p){var q=p;for(var i=0;i<BMG.w.length;i++){try{var w=BMG.w[i];
  var raw=await dec(await kek(q,w.s,BMG.n),w);var kg=await imp(raw);r=new TextDecoder().decode(await dec(kg,BMG.t));pend=b64(raw);if(BMG.e){try{pende=b64(await dec(await kek(q,BMG.e.s,BMG.n),BMG.e))}catch(e){}}break}catch(e){}}}
 memo[p]=r;return r};
window.HUBGKEY=async function(){var g=HUBG();if(!g||!window.BMG)return null;try{return await imp(u8(g))}catch(e){return null}};
window.HUBEP=async function(){var e=get(E);if(!e||!window.BMG||!BMG.p)return null;try{return JSON.parse(new TextDecoder().decode(await dec(await imp(u8(e)),BMG.p)))}catch(x){return null}};
window.HUBOV=async function(){var k=await HUBGKEY();if(!k)return null;try{return JSON.parse(new TextDecoder().decode(await dec(k,BMG.g)))}catch(e){return null}};
function badge(){if(document.getElementById('gbadge'))return;var b=document.createElement('div');b.id='gbadge';b.textContent='🔓 Gestão · CPF completo';
 b.style.cssText='position:fixed;left:max(10px,env(safe-area-inset-left));bottom:max(14px,env(safe-area-inset-bottom));z-index:60;background:#1b5e20;color:#fff;font:700 12px/1 system-ui,sans-serif;padding:8px 11px;border-radius:999px;box-shadow:0 4px 12px rgba(0,0,0,.25);opacity:.92;pointer-events:none';
 (document.body||document.documentElement).appendChild(b)}
/* devolve os CPFs completos (só com a chave de gestão nesta sessão) */
window.HUBFULL=async function(mod,p){var o=await HUBOV();if(!o)return p;try{
 if(mod==='perm'){p.forEach(function(x,i){if(o.perm[i])x.d=o.perm[i]})}
 else if(mod==='polo'){for(var a in o.polo){if(p.F[a])p.F[a][2]=o.polo[a]}(p.N||[]).forEach(function(x){if(o.polon&&o.polon[x.a])x.doc=o.polon[x.a]})}
 else if(mod==='orla'){p.R.forEach(function(r,i){var v=o.orla[i];if(v){r.d=v[0];r.cpf=v[1]}});if(o.inc)p.inc=o.inc}
 if(mod==='perm'&&o.permobs){p.forEach(function(x,i){(o.permobs[i]||[]).forEach(function(t,j){if(t!=null&&x.A[j])x.A[j].obs=t})})}
}catch(e){}if(document.body)badge();else addEventListener('DOMContentLoaded',badge);return p};
/* CPF mascarado (***xxxxxx**): acha pelo CPF completo ou pelos números do meio */
window.HUBCPF=function(d,q){d=String(d||'');if(!q)return false;if(d.indexOf(q)>=0)return true;return q.length===11&&d.charAt(0)==='*'&&d.slice(3,9)===q.slice(3,9)};
})();
