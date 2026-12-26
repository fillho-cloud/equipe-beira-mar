(async function(){
var key,D,flt='*',q='',shown=20,openId=null;
var $=function(i){return document.getElementById(i)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var nrm=function(s){return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase()};
var dig=function(s){return String(s||'').replace(/\D/g,'')};
var title=function(s){return String(s).toLowerCase().replace(/(^|\s)(\S)/g,function(m,a,b){return a+b.toUpperCase()}).replace(/\s(De|Da|Do|Dos|Das|E)\s/g,function(m){return m.toLowerCase()})};

function G(k){for(var i=0;i<D.G.length;i++)if(D.G[i].k===k)return D.G[i]}
function match(r){
  if(flt==='*'){}else if(flt==='@autos'){if(!r.pl)return false}else if(flt==='@alerta'){if(!r.al||!r.al.length)return false}else if(r.g!==flt)return false;
  if(!q)return true;
  var Q=nrm(q).trim(); if(!Q)return true;
  var dq=dig(Q);
  if(/^[ABLEMC]\d{1,2}$/.test(Q.replace(/\s/g,''))){var c=Q.replace(/\s/g,'');return (r.pos&&r.pos.split('· ')[1].replace('ponto ','')===c)||nrm(r.tpu).replace(/\s/g,'')===c||nrm(r.tpu).split(/,\s*/).indexOf(c)>=0}
  var mb=Q.match(/^BOX\s*(\d+)$/); if(mb)return r.g==='Mercado dos Peixes'&&dig(r.tpu)===String(+mb[1]);
  if(dq.length>=3&&dq.length===Q.replace(/[\s.\-\/P]/g,'').length) return HUBCPF(r.d,dq)||dig(r.p).indexOf(dq)>=0||(dq.length<=3&&dig(r.tpu)===dq)||(r.pl||[]).some(function(x){return dig(x.a).indexOf(dq)===0});
  var toks=Q.split(/\s+/),N=nrm(r.n+' '+(r.nf||[]).join(' ')+' '+(r.mapn||'')+' '+(r.tip||'')+' '+(r.tipm||''));
  return toks.every(function(t){return N.indexOf(t)>=0});
}
function stats(){
  var h='',tot=D.R.length,ca=0,cl=0;D.R.forEach(function(r){if(r.pl)ca++;if(r.al&&r.al.length)cl++});
  var cards=[{k:'*',n:'Todos',c:'#3a3fb5',v:tot,s:'permissionários'}].concat(D.G.map(function(g){return{k:g.k,n:g.nome,c:g.cor,v:D.R.filter(function(r){return r.g===g.k}).length,s:g.curto}}))
   .concat([{k:'@autos',n:'Com autos',c:'#d32f2f',v:ca,s:'na Op. Permissionário Legal'}]);
  cards.forEach(function(x){h+='<button class="st" role="radio" aria-checked="'+(x.k===flt)+'" data-k="'+esc(x.k)+'" style="--c:'+x.c+'"><span>'+esc(x.n)+'</span><b>'+x.v+'</b>'+(x.s?'<small>'+esc(x.s)+'</small>':'')+'</button>'});
  $('stats').innerHTML=h;
}
function rowSub(r){
  var g=G(r.g),a=[];
  a.push(g.nome);
  if(r.tpu)a.push((/^(Box|Posição|[A-Z]\d)/.test(r.tpu)?'':'TPU nº ')+r.tpu);
  if(r.pos)a.push(r.pos);
  if(r.tip&&r.tip!=='BOX'&&r.tip!=='GALERIA'&&r.tip!=='ITINERANTE'&&r.tip!=='PACOTE TURÍSTICO')a.push(title(r.tip));
  return a.join(' · ');
}
function detail(r,i){
  var g=G(r.g),h='<div class="det"><dl class="kv">';
  h+='<dt>'+(r.d.length===14?'CNPJ':'CPF')+'</dt><dd>'+esc(r.cpf||'—')+'</dd>';
  h+='<dt>Processo</dt><dd>'+esc(r.p||'—')+'</dd>';
  if(r.tpu)h+='<dt>'+(r.g==='Mercado dos Peixes'?'Box':r.g==='Galeria de Artes'?'Posição':r.g==='Quiosques'?'Quiosque':'Nº TPU')+'</dt><dd>'+esc(r.tpu.replace(/^(Box|Posição) /,''))+'</dd>';
  if(r.tip)h+='<dt>Tipo</dt><dd>'+esc(title(r.tip))+'</dd>';
  if(r.pos)h+='<dt>Ilha e ponto</dt><dd>'+esc(r.pos)+'</dd>';
  h+='<dt>Local</dt><dd>'+esc(g.local)+'</dd>';
  if(r.nf)h+='<dt>Nome fantasia</dt><dd>'+esc(r.nf.join('; '))+'</dd>';
  if(r.tb)h+='<dt>Também em</dt><dd>'+esc(r.tb.join('; '))+'</dd>';
  h+='</dl>';
  (r.al||[]).forEach(function(a){h+='<div class="al">⚠️ '+esc(a)+'</div>'});
  if(r.vd){h+='<p class="sec" style="margin:12px 0 4px">Vistoria sem auto na Operação Permissionário Legal</p>';r.vd.forEach(function(d){h+='<a class="au" target="_blank" rel="noopener" href="https://fiscalize.agefis.fortaleza.ce.gov.br/v2/#/demandas/'+d.os.slice(-7)+'/detalhe"><b>Vistoria de '+esc(d.dt)+'</b><br>'+esc(d.res)+'<br>Demanda '+esc(d.os)+' · '+esc(d.oss)+'<span class="go">Abrir a demanda no Fiscalize ↗</span></a>'})}
  if(r.pl){h+='<p class="sec" style="margin:12px 0 4px">Autos na Operação Permissionário Legal</p>';r.pl.forEach(function(a){h+='<a class="au" href="permissionario-legal.html?v='+LINKV.perm+'&q='+encodeURIComponent(dig(a.a))+'"><b>Auto '+esc(a.a)+'</b> · '+esc(a.dt)+'<br>'+esc(a.s)+(a.loc?' · '+esc(a.loc):'')+(a.os?'<br>Demanda '+esc(a.os)+(a.oss?' · '+esc(a.oss):''):'')+'<span class="go">Abrir na Operação Permissionário Legal ›</span></a>'})}
  if(r.po)h+='<div class="au" style="border-left-color:#ff7a59"><b>Autos no Polo Artesanal:</b> '+esc(r.po.join(', '))+'</div>';
  (r.cx||[]).forEach(function(x){h+='<a class="au" href="'+esc(x[1])+'"><b>'+esc(x[0])+'</b><span class="go">Abrir ›</span></a>'});
  (g.maps||[]).forEach(function(m){var M=D.maps.filter(function(x){return x.id===m})[0];if(M)h+='<button class="mbtn" data-map="'+M.id+'">🗺️ '+esc(M.btn||M.t)+'</button>'});
  return h+'</div>';
}
function foraHtml(x){return '<div class="fi"><b>'+esc(title(x.n))+'</b><span>'+esc(x.loc)+'</span>'+esc(x.m)+'<br>'+x.a.map(function(a){return '<a href="permissionario-legal.html?v='+LINKV.perm+'&q='+encodeURIComponent(dig(a[0]))+'">Auto '+esc(a[0])+' · '+esc(a[1])+' ›</a>'}).join('')+'</div>'}
function fora(){var X=D.X||[],e=$('fr');if(!X.length)return;e.hidden=false;
  e.innerHTML='<summary>⚠️ '+X.length+' autuados fora da relação da Regional 2<small>Toque para ver os nomes e o motivo</small></summary><p>Foram autuados na Operação Permissionário Legal, mas não estão na lista que a Regional 2 enviou (Ofício nº 1097/2026). Isso não prova que estejam irregulares: é preciso conferir com a Regional 2.</p>'+X.map(foraHtml).join('')}
/* Lista para a ronda (26/12/2026): Trechos 1 a 4, quem ainda não tem auto na operação; refeita sozinha a cada abertura */
function rdSub(r){return [r.pos||'',r.tpu?'TPU nº '+r.tpu:'',r.tip?title(r.tip):''].filter(Boolean).join(' · ')}
function rdGrupos(){var kc=function(r){var m=(r.pos||'').match(/^Ilha (\S+) · ponto ([A-Z]+)(\d+)/);return m?[m[1]==='Equipamentos'?999:+m[1],m[2],+m[3]]:[500,'',+(dig(r.tpu)||0)]};
 return D.G.filter(function(g){return /^Trecho \d$/.test(g.k)}).map(function(g){var L=D.R.filter(function(r){return r.g===g.k&&!r.pl}).sort(function(a,b){var x=kc(a),y=kc(b);return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]?1:0)||x[2]-y[2]});return{g:g,t:D.R.filter(function(r){return r.g===g.k}).length,s:L.filter(function(r){return !r.vd}),v:L.filter(function(r){return r.vd})}})}
function ronda(){var X=rdGrupos(),e=$('rd'),n=X.reduce(function(a,x){return a+x.s.length+x.v.length},0);if(!n)return;e.hidden=false;
 var it=function(r){return '<div class="fi"><b>'+esc(title(r.n))+'</b><span>'+esc(rdSub(r))+'</span>'+(r.nf?esc(r.nf.join('; '))+'<br>':'')+(r.vd||[]).map(function(d){return 'Vistoria de '+esc(d.dt)+': '+esc(d.res)}).join('<br>')+'<a href="ordenamento-orla.html?q='+encodeURIComponent(r.n)+'">Ver os dados ›</a></div>'};
 e.innerHTML='<summary>📋 Lista para a ronda: '+n+' permissionários sem auto<small>Trechos 1 a 4, na ordem das ilhas</small></summary><p>Estão na relação da Regional 2 e não têm auto na Operação Permissionário Legal. Isso não quer dizer que estejam irregulares, nem que nunca foram abordados: vistoria sem auto só aparece aqui quando está registrada no site.</p>'
  +X.map(function(x,i){return '<details><summary>'+esc(x.g.nome)+': '+(x.s.length+x.v.length)+' de '+x.t+'<small>'+esc(x.g.curto)+'</small></summary><button type="button" class="cp" data-r="'+i+'">Copiar a lista do '+esc(x.g.nome)+'</button>'+(x.v.length?'<h4>Com vistoria sem auto ('+x.v.length+')</h4>'+x.v.map(it).join('')+'<h4>Sem vistoria registrada no site ('+x.s.length+')</h4>':'')+x.s.map(it).join('')+'</details>'}).join('');
 e.addEventListener('click',async function(ev){var b=ev.target.closest('.cp');if(!b)return;var x=X[+b.dataset.r],ln=function(r){return '- '+title(r.n)+' ('+rdSub(r)+')'};
  var t=x.g.nome+': permissionários sem auto na operação ('+(x.s.length+x.v.length)+')\n'+(x.v.length?'Com vistoria sem auto:\n'+x.v.map(ln).join('\n')+'\nSem vistoria registrada:\n':'')+x.s.map(ln).join('\n'),old=b.textContent,ok=false;
  try{await navigator.clipboard.writeText(t);ok=true}catch(_){try{var ta=document.createElement('textarea');ta.value=t;ta.style.cssText='position:fixed;top:0;opacity:0';document.body.appendChild(ta);ta.select();ok=document.execCommand('copy');ta.remove()}catch(_){}}
  b.textContent=ok?'✓ Lista copiada':'Não consegui copiar';setTimeout(function(){b.textContent=old},2200)})}
function foraBusca(){var Q=nrm(q).trim();if(!Q||flt!=='*')return [];var dq=dig(Q);
  if(dq.length>=3&&dq.length===Q.replace(/[\s.\-\/P]/g,'').length)return (D.X||[]).filter(function(x){return HUBCPF(x.d,dq)||x.a.some(function(a){return dig(a[0]).indexOf(dq)===0})});
  var t=Q.split(/\s+/);return Q.length<3||/^[A-Z]*\s*\d+$/.test(Q)?[]:(D.X||[]).filter(function(x){var N=nrm(x.n+' '+x.nf);return t.every(function(w){return N.indexOf(w)>=0})})}
function render(){
  var rs=D.R.filter(match),h='';
  if(flt==='*'||flt==='@autos')rs=rs.slice().sort(function(x,y){return x.n.localeCompare(y.n,'pt',{sensitivity:'base'})});
  var lbl=flt==='*'?'Todos os grupos':flt==='@autos'?'Com autos na operação':flt==='@alerta'?'Com alerta':G(flt).nome;
  $('rtitle').textContent=lbl;$('rcount').textContent=rs.length+(rs.length===1?' pessoa':' pessoas');
  rs.slice(0,shown).forEach(function(r){var i=D.R.indexOf(r),g=G(r.g),op=openId===i;
    h+='<div class="it'+(op?' open':'')+'" style="--c:'+g.cor+'"><button data-i="'+i+'" aria-expanded="'+op+'"><div class="nm">'+esc(title(r.n))+'</div><div class="sub">'+esc(rowSub(r))+'</div>'
     +(r.pl?'<span class="bd r">'+r.pl.length+(r.pl.length>1?' autos':' auto')+'</span>':'')+(r.al&&r.al.length?'<span class="bd w">alerta</span>':'')+(r.tb?'<span class="bd b">em 2 grupos</span>':'')+'</button>'+(op?detail(r,i):'')+'</div>'});
  var fb=foraBusca(),fh=fb.length?'<p class="sec" style="margin:14px 0 6px">Fora da relação da Regional 2</p>'+fb.map(foraHtml).join(''):'';
  if(!rs.length&&!fb.length)h='<div class="empty">Ninguém encontrado na relação oficial.<br><b>Atenção:</b> não estar na relação não prova irregularidade nos trechos ainda em reordenamento (do Trecho 5 em diante).</div>';
  $('list').innerHTML=h+fh;$('more').hidden=rs.length<=shown;
  var W=$('resw'),SG=$('secg');if(q){if(W.nextElementSibling!==SG)SG.parentNode.insertBefore(W,SG)}else if($('stats').nextElementSibling!==W)$('stats').after(W);
}
function maps(){
  $('maps').innerHTML=D.maps.map(function(m){return '<button class="mp" data-map="'+m.id+'" style="--c:'+m.c+'">'+esc(m.t)+'<small>'+esc(m.s||'')+'</small></button>'}).join('');
}
function inc(){if(!D.inc||!D.inc.length){var e=$('inc');if(e){var t=e.previousElementSibling;if(t&&t.classList.contains('sec'))t.remove();e.remove()}return}
  var by={};D.inc.forEach(function(x){(by[x.g]=by[x.g]||[]).push(x.t)});
  var h='<summary>'+D.inc.length+' pontos para conferir com a Regional 2</summary>';
  Object.keys(by).forEach(function(g){h+='<h3>'+esc(g)+'</h3><ul>'+by[g].map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul>'});
  $('inc').innerHTML=h;
}
// visualizador de croquis
var vz=1,nat=[0,0],cache={};
function fit(){var s=$('vs'),im=s.querySelector('img');if(!im)return;vz=Math.min(s.clientWidth/nat[0],s.clientHeight/nat[1]);if(nat[1]>nat[0]*1.3)vz=s.clientWidth/nat[0];apply()}
function apply(){var im=$('vs').querySelector('img');if(im){im.style.width=Math.round(nat[0]*vz)+'px'}}
function zoom(f){var s=$('vs'),cx=(s.scrollLeft+s.clientWidth/2)/(nat[0]*vz),cy=(s.scrollTop+s.clientHeight/2)/(nat[1]*vz);vz=Math.max(0.15,Math.min(3,vz*f));apply();s.scrollLeft=cx*nat[0]*vz-s.clientWidth/2;s.scrollTop=cy*nat[1]*vz-s.clientHeight/2}
async function openMap(id){
  var M=D.maps.filter(function(x){return x.id===id})[0];if(!M)return;
  $('vt').textContent=M.t;$('vs').innerHTML='<div class="ld">Abrindo o croqui…</div>';$('vw').classList.add('on');document.body.style.overflow='hidden';
  try{var url=cache[id];if(!url){var r=await fetch('files/'+M.f+'.bin');var b=new Uint8Array(await r.arrayBuffer());var pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12));url=cache[id]=URL.createObjectURL(new Blob([pt],{type:'image/jpeg'}))}
   var im=new Image();im.alt=M.t;im.onload=function(){nat=[im.naturalWidth,im.naturalHeight];$('vs').innerHTML='';$('vs').appendChild(im);fit()};im.src=url}
  catch(e){$('vs').innerHTML='<div class="ld">Não consegui abrir o croqui. Tente de novo.</div>'}
}
function closeMap(){$('vw').classList.remove('on');document.body.style.overflow=''}
function start(d){
  D=d;$('lockwrap').remove();$('app').hidden=false;
  $('sub').innerHTML=d.sub;$('rules').innerHTML=d.regras;$('src').innerHTML=d.src;
  stats();render();maps();inc();fora();ronda();
  $('stats').addEventListener('click',function(e){var b=e.target.closest('.st');if(!b)return;flt=b.dataset.k;shown=20;openId=null;stats();render();$('rtitle').scrollIntoView({behavior:'smooth',block:'start'})});
  var t;$('q').addEventListener('input',function(){clearTimeout(t);t=setTimeout(function(){q=$('q').value;$('clr').hidden=!q;shown=20;openId=null;render()},120)});
  $('clr').addEventListener('click',function(){$('q').value='';q='';$('clr').hidden=true;render();$('q').focus()});
  $('list').addEventListener('click',function(e){var m=e.target.closest('[data-map]');if(m){openMap(m.dataset.map);return}var b=e.target.closest('button[data-i]');if(!b)return;var i=+b.dataset.i;openId=openId===i?null:i;render()});
  $('more').addEventListener('click',function(){shown+=40;render()});
  $('maps').addEventListener('click',function(e){var m=e.target.closest('[data-map]');if(m)openMap(m.dataset.map)});
  $('vx').addEventListener('click',closeMap);$('vp').addEventListener('click',function(){zoom(1.4)});$('vm').addEventListener('click',function(){zoom(1/1.4)});$('vf').addEventListener('click',fit);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMap()});
  window.addEventListener('resize',function(){if($('vw').classList.contains('on'))fit()});
  $('sair').addEventListener('click',function(){HUBOUT();location.replace('index.html')});
  try{var u=new URLSearchParams(location.search).get('q');if(u){$('q').value=u;q=u;$('clr').hidden=false;render();var rs1=D.R.filter(match);if(rs1.length===1){openId=D.R.indexOf(rs1[0]);render()}}}catch(_){}
}
async function tryPw(p){key=await BM.key(p,ORLA.s,ORLA.n);var d=await BM.open(ORLA,key);d=await HUBFULL('orla',d);start(d);return true}
var s=HUBPW();if(s){try{await tryPw(s);return}catch(e){HUBOUT()}}
BM.wire(tryPw);
})();
