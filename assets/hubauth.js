/* tiny-inflate 1.0.3 (c) Devon Govett, MIT */
!function(){function t(){this.table=new Uint16Array(16),this.trans=new Uint16Array(288)}function e(e,r){this.source=e,this.sourceIndex=0,this.tag=0,this.bitcount=0,this.dest=r,this.destLen=0,this.ltree=new t,this.dtree=new t}var r=new t,n=new t,o=new Uint8Array(30),a=new Uint16Array(30),s=new Uint8Array(30),i=new Uint16Array(30),u=new Uint8Array([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),c=new t,f=new Uint8Array(320);function d(t,e,r,n){var o,a;for(o=0;o<r;++o)t[o]=0;for(o=0;o<30-r;++o)t[o+r]=o/r|0;for(a=n,o=0;o<30;++o)e[o]=a,a+=1<<t[o]}var b=new Uint16Array(16);function l(t,e,r,n){var o,a;for(o=0;o<16;++o)t.table[o]=0;for(o=0;o<n;++o)t.table[e[r+o]]++;for(t.table[0]=0,a=0,o=0;o<16;++o)b[o]=a,a+=t.table[o];for(o=0;o<n;++o)e[r+o]&&(t.trans[b[e[r+o]]++]=o)}function w(t){t.bitcount--||(t.tag=t.source[t.sourceIndex++],t.bitcount=7);var e=1&t.tag;return t.tag>>>=1,e}function h(t,e,r){if(!e)return r;for(;t.bitcount<24;)t.tag|=t.source[t.sourceIndex++]<<t.bitcount,t.bitcount+=8;var n=t.tag&65535>>>16-e;return t.tag>>>=e,t.bitcount-=e,n+r}function v(t,e){for(;t.bitcount<24;)t.tag|=t.source[t.sourceIndex++]<<t.bitcount,t.bitcount+=8;var r=0,n=0,o=0,a=t.tag;do{n=2*n+(1&a),a>>>=1,++o,r+=e.table[o],n-=e.table[o]}while(n>=0);return t.tag=a,t.bitcount-=o,e.trans[r+n]}function I(t,e,r){var n,o,a,s,i,d;for(n=h(t,5,257),o=h(t,5,1),a=h(t,4,4),s=0;s<19;++s)f[s]=0;for(s=0;s<a;++s){var b=h(t,3,0);f[u[s]]=b}for(l(c,f,0,19),i=0;i<n+o;){var w=v(t,c);switch(w){case 16:var I=f[i-1];for(d=h(t,2,3);d;--d)f[i++]=I;break;case 17:for(d=h(t,3,3);d;--d)f[i++]=0;break;case 18:for(d=h(t,7,11);d;--d)f[i++]=0;break;default:f[i++]=w}}l(e,f,0,n),l(r,f,n,o)}function g(t,e,r){for(;;){var n,u,c,f,d=v(t,e);if(256===d)return 0;if(d<256)t.dest[t.destLen++]=d;else for(n=h(t,o[d-=257],a[d]),u=v(t,r),f=c=t.destLen-h(t,s[u],i[u]);f<c+n;++f)t.dest[t.destLen++]=t.dest[f]}}function x(t){for(var e,r;t.bitcount>8;)t.sourceIndex--,t.bitcount-=8;if((e=256*(e=t.source[t.sourceIndex+1])+t.source[t.sourceIndex])!==(65535&~(256*t.source[t.sourceIndex+3]+t.source[t.sourceIndex+2])))return-3;for(t.sourceIndex+=4,r=e;r;--r)t.dest[t.destLen++]=t.source[t.sourceIndex++];return t.bitcount=0,0}!function(t,e){var r;for(r=0;r<7;++r)t.table[r]=0;for(t.table[7]=24,t.table[8]=152,t.table[9]=112,r=0;r<24;++r)t.trans[r]=256+r;for(r=0;r<144;++r)t.trans[24+r]=r;for(r=0;r<8;++r)t.trans[168+r]=280+r;for(r=0;r<112;++r)t.trans[176+r]=144+r;for(r=0;r<5;++r)e.table[r]=0;for(e.table[5]=32,r=0;r<32;++r)e.trans[r]=r}(r,n),d(o,a,4,3),d(s,i,2,1),o[28]=0,a[28]=258,window.BMINF=function(t,o){var a,s,i=new e(t,o);do{switch(a=w(i),h(i,2,0)){case 0:s=x(i);break;case 1:s=g(i,r,n);break;case 2:I(i,i.ltree,i.dtree),s=g(i,i.ltree,i.dtree);break;default:s=-3}if(0!==s)throw new Error("Data error")}while(!a);return i.destLen<i.dest.length?"function"==typeof i.dest.slice?i.dest.slice(0,i.destLen):i.dest.subarray(0,i.destLen):i.dest}}();
/* dados comprimidos antes de cifrar (byte 0 + tamanho + deflate); dados antigos (JSON puro) continuam abrindo */
window.BMJ=function(buf){var a=new Uint8Array(buf);if(a.length>5&&a[0]===0){var n=(a[1]|a[2]<<8|a[3]<<16|a[4]<<24)>>>0;a=BMINF(a.subarray(5),new Uint8Array(n))}return JSON.parse(new TextDecoder().decode(a))};
(function(){var K='bm-hub-pw',G='bm-hub-g',E='bm-hub-e',pend=null,pende=null,memo={};
var SS=function(){var a=[];try{a.push(localStorage)}catch(e){}try{a.push(sessionStorage)}catch(e){}return a};
var get=function(k){try{return localStorage.getItem(k)||sessionStorage.getItem(k)}catch(e){return null}};
window.HUBPW=function(){return get(K)};
window.HUBG=function(){return get(G)};
window.HUBE=function(){return get(E)};
window.HUBSET=function(p,rem){try{SS().forEach(function(s){s.removeItem(K);s.removeItem(G);s.removeItem(E)});var s=rem?localStorage:sessionStorage;s.setItem(K,p);if(pend)s.setItem(G,pend);if(pende)s.setItem(E,pende)}catch(e){}};
window.HUBOUT=function(){try{SS().forEach(function(s){s.removeItem('bm-hub-k');s.removeItem(K);s.removeItem(G);s.removeItem(E)})}catch(e){}};
var u8=function(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})};
var b64=function(a){return btoa(String.fromCharCode.apply(null,new Uint8Array(a)))};
async function kek(p,s,n){var k=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt:u8(s),iterations:n,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['decrypt'])}
async function imp(raw){return crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt'])}
async function dec(k,e){return crypto.subtle.decrypt({name:'AES-GCM',iv:u8(e.i)},k,u8(e.c))}
/* chave de cada módulo guardada só nesta aba (sessionStorage), presa à senha: abrir outro módulo não refaz o cálculo lento da senha (25/12/2026) */
window.HUBKEY=async function(pw,s,n){var id=s+':'+n,c={},h='';
 try{h=b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(pw+'|'+id)));c=JSON.parse(sessionStorage.getItem('bm-hub-k')||'{}')||{}}catch(e){c={}}
 if(h&&c[id]&&c[id].h===h){try{return await crypto.subtle.importKey('raw',u8(c[id].k),'AES-GCM',false,['decrypt'])}catch(e){}}
 var m=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);
 var k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:u8(s),iterations:n,hash:'SHA-256'},m,{name:'AES-GCM',length:256},true,['decrypt']);
 if(h&&get(K)===pw){try{c[id]={h:h,k:b64(await crypto.subtle.exportKey('raw',k))};sessionStorage.setItem('bm-hub-k',JSON.stringify(c))}catch(e){}}
 return k};
/* senha de gestão (erasmo-…/aline-…): abre o cofre e devolve a senha da equipe; qualquer outra senha volta igual */
window.HUBTRY=async function(p){p=String(p||'').trim();if(p in memo){return memo[p]}var r=p;pend=null;pende=null;
 if(window.BMG&&p){var q=p;for(var i=0;i<BMG.w.length;i++){try{var w=BMG.w[i];
  var raw=await dec(await kek(q,w.s,BMG.n),w);var kg=await imp(raw);r=new TextDecoder().decode(await dec(kg,BMG.t));pend=b64(raw);if(BMG.e){try{pende=b64(await dec(await kek(q,BMG.e.s,BMG.n),BMG.e))}catch(e){}}break}catch(e){}}}
 memo[p]=r;return r};
window.HUBGKEY=async function(){var g=HUBG();if(!g||!window.BMG)return null;try{return await imp(u8(g))}catch(e){return null}};
window.HUBEP=async function(){var e=get(E);if(!e||!window.BMG||!BMG.p)return null;try{return BMJ(await dec(await imp(u8(e)),BMG.p))}catch(x){return null}};
window.HUBOV=async function(){var k=await HUBGKEY();if(!k)return null;try{return BMJ(await dec(k,BMG.g))}catch(e){return null}};
function badge(){if(document.getElementById('gbadge'))return;var b=document.createElement('div');b.id='gbadge';b.textContent='🔓 Gestão · CPF completo';
 b.style.cssText='display:table;align-self:flex-start;justify-self:start;width:max-content;margin:10px 0 0;background:#1b5e20;color:#fff;font:700 13px/1 Figtree,system-ui,sans-serif;padding:8px 12px;border-radius:999px';
 var h=document.querySelector('.dhead .in')||document.querySelector('header')||document.body;h.appendChild(b)}
/* devolve os CPFs completos (só com a chave de gestão nesta sessão) */
window.HUBFULL=async function(mod,p){var o=await HUBOV();if(!o)return p;try{
 if(mod==='perm'){p.forEach(function(x,i){if(o.perm[i])x.d=o.perm[i]})}
 else if(mod==='polo'){for(var a in o.polo){if(p.F[a])p.F[a][2]=o.polo[a]}(p.N||[]).forEach(function(x){if(o.polon&&o.polon[x.a])x.doc=o.polon[x.a]});(p.DM||[]).forEach(function(x){if(o.polod&&o.polod[x.os])x.doc=o.polod[x.os]})}
 else if(mod==='orla'){p.R.forEach(function(r,i){var v=o.orla[i];if(v){r.d=v[0];r.cpf=v[1]}});if(o.inc)p.inc=o.inc}
 if(mod==='perm'&&o.permobs){p.forEach(function(x,i){(o.permobs[i]||[]).forEach(function(t,j){if(t!=null&&x.A[j])x.A[j].obs=t})})}
}catch(e){}if(document.body)badge();else addEventListener('DOMContentLoaded',badge);return p};
/* CPF mascarado (***xxxxxx**): acha pelo CPF completo ou pelos números do meio */
window.HUBCPF=function(d,q){d=String(d||'');if(!q)return false;if(d.indexOf(q)>=0)return true;return q.length===11&&d.charAt(0)==='*'&&d.slice(3,9)===q.slice(3,9)};
})();
/* casinha: some ao descer a página e volta ao subir, para não cobrir botões (26/12/2026) */
(function(){var y=0;addEventListener('scroll',function(){var h=document.querySelector('.hubback'),n=scrollY;if(!h)return;if(Math.abs(n-y)<6)return;var fim=innerHeight+n>document.documentElement.scrollHeight-60;h.classList.toggle('hbx',n>y&&n>60&&!fim);y=n},{passive:true})})();
/* uso sem internet: sw.js guarda no aparelho as páginas (cifradas, como no site). Aviso quando a rede não responde */
(function(){if(!('serviceWorker' in navigator)||!window.isSecureContext)return;
 addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});
  var av=function(on){var b=document.getElementById('offb');if(!on){if(b)b.remove();return}if(b)return;b=document.createElement('div');b.id='offb';b.setAttribute('role','status');b.style.cssText='background:#1c1e3a;color:#fff;font:700 14px/1.4 Figtree,system-ui,sans-serif;padding:10px 16px;text-align:center;position:relative;z-index:70';b.textContent='📴 Sem internet ou com sinal fraco: mostrando a cópia guardada neste aparelho'+(window.BMD?', com dados de '+BMD:'')+'.';document.body.insertBefore(b,document.body.firstChild)};
  var t=function(){var c=window.AbortController?new AbortController():null,k=setTimeout(function(){if(c)c.abort()},6000);fetch('robots.txt?p='+Date.now(),{cache:'no-store',signal:c?c.signal:undefined}).then(function(r){clearTimeout(k);av(!r.ok)}).catch(function(){clearTimeout(k);av(true)})};
  t();addEventListener('online',t);addEventListener('offline',function(){av(true)})})})();
