/* Busca da Pesquisa, usada também na página inicial: uma regra só para as duas telas (26/12/2026) */
window.PQ=(function(){
const norm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase(),dig=s=>String(s||"").replace(/\D/g,"");
const NAO=new Set(["pdf","adv","fid","pid","fora","m","id","k"]);
const txt=(o,k)=>o==null||NAO.has(k)?"":typeof o==="object"?(Array.isArray(o)?o.map(x=>txt(x)):Object.entries(o).filter(([kk])=>kk[0]!=="_").map(([kk,v])=>txt(v,kk))).filter(Boolean).join(" · "):typeof o==="boolean"?"":String(o);
/* som parecido: Souza/Sousa, Luiz/Luis, Thiago/Tiago, Wagner/Vagner */
const fon=s=>s.replace(/PH/g,"F").replace(/[WV]/g,"V").replace(/Y/g,"I").replace(/CH|SH/g,"X").replace(/H/g,"").replace(/CK|K|Q(?=U)/g,"C").replace(/C(?=[EI])/g,"S").replace(/Z/g,"S").replace(/G(?=[EI])/g,"J").replace(/N(?=[PB])/g,"M").replace(/([A-Z])\1+/g,"$1");
const ehTpu=(t,q)=>{const a=(t.match(/[A-Z]+|\d+/g)||[]).map(x=>/\d/.test(x)?String(+x):x).join(" "),b=(q.match(/[A-Z]+|\d+/g)||[]).map(x=>/\d/.test(x)?String(+x):x).join(" ");return b&&(a===b||a.startsWith(b+" "))};
function idx(F){F.forEach(f=>{f._n=norm([f.n,...(f.an||[]),...f.r.map(r=>r.mapn||"")].join(" "));f._nf=norm([...f.nf,...(f.h||[]).map(x=>x.nf&&x.nf!=="---"?x.nf:"")].join(" "));f._fo=fon(f._n+" "+f._nf);f._w=txt(f);f._W=norm(f._w);f._D=[...new Set((f._w.replace(/(\d)[.\/-](?=\d)/g,"$1").match(/\d{5,}/g)||[]))];f._a=[...f.r.map(r=>dig(r.a||"")),...(f.h||[]).map(x=>dig(x.n)),...f.r.flatMap(r=>(r.docs||[]).map(x=>dig(x[0])))].filter(Boolean);f._t=f.r.map(r=>norm(r.tpu||"")).filter(Boolean);f._b=f.r.flatMap(r=>r.bx||[]).map(String);f._x=f.r.flatMap(r=>[r.os,r.spu,r.p,r.pid,r.id].filter(Boolean).map(x=>dig(String(x)))).filter(x=>x.length>=3)})}
function achar(F,v){const q=norm(v).trim(),d=dig(v),bx=q.match(/^BOX\s*(\d+)$/),tp=q.match(/^TPU\s*(?:N\S*\s*)?(.+)$/);
 if(!bx&&!tp&&q.length<3&&d.length<3)return null;
 let m,c=[],p=[];const ws=q.split(/\s+/),ord=l=>l.sort((a,b)=>a.n.localeCompare(b.n,"pt",{sensitivity:"base"}));F.forEach(f=>f._c="");
 if(bx)m=F.filter(f=>f._b.includes(String(+bx[1])));
 else if(tp)m=F.filter(f=>f._t.some(t=>ehTpu(t,tp[1])));
 else m=F.filter(f=>!f.bo&&ws.every(w=>f._n.includes(w)||f._nf.includes(w))||(d.length>=3&&!/[A-Z]{4}/.test(q)&&((f.d&&(HUBCPF(f.d,d)||f.d.includes(d)))||f._a.some(a=>a.startsWith(d))||f._x.some(x=>x.includes(d))||f._t.includes(q)||(d.length>=5&&f._D.some(x=>x.startsWith(d))))));
 if(!bx&&!tp&&/[A-Z]{3}/.test(q)){const S=new Set(m);
  const wf=ws.map(fon);if(q.length>=4)p=F.filter(f=>!S.has(f)&&!f.bo&&wf.every(w=>(" "+f._fo).includes(" "+w)));p.forEach(f=>S.add(f));
  if(q.length>=4)c=F.filter(f=>!S.has(f)&&!f.bo&&f._W.includes(q));
  c.forEach(f=>{const i=f._W.length===f._w.length?f._W.indexOf(q):-1;f._c=i<0?q:f._w.slice(Math.max(0,i-40),i+q.length+40)})}
 ord(m);ord(p);ord(c);return {q,d,bx,tp,m,p,c}
}
async function abrir(pw){const d=await BM.open(PESQ,await BM.key(pw,PESQ.s,PESQ.n)),F=d.f,o=await HUBOV();if(o&&o.pesq){for(const i in o.pesq){if(F[i])F[i].d=o.pesq[i]}}idx(F);return F}
return {norm,dig,achar,abrir}})();
