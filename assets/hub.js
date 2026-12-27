(async function(){
var hub;
function chips(d){document.querySelectorAll('.chips[data-k]').forEach(function(ul){var a=d.chips[ul.dataset.k]||[];ul.innerHTML=a.map(function(t){return '<li>'+t.replace(/</g,'&lt;')+'</li>'}).join('')})}
/* resumo das demandas: só para a gestão */
var dmOk=false;async function demandas(){if(dmOk)return;dmOk=true;var o=await HUBOV(),e=document.getElementById('dmh');if(!o||!o.dm||!e){dmOk=false;return}var n=function(k){return o.dm.L.filter(function(x){return x.g===k}).length};
 e.innerHTML='<b>📋 Demandas</b><span><strong>'+n('d')+'</strong> devolvidas para correção · <strong>'+n('s')+'</strong> sem resposta · <strong>'+n('r')+'</strong> respondidas, com a gerência</span><i>Ver as demandas →</i>';e.hidden=false}
/* pesquisa na página inicial: o índice só é baixado quando a pessoa toca no campo */
function busca(){var q=document.getElementById('hq'),o=document.getElementById('hqr'),F=null,ca=null,N={polo:'Polo Artesanal',perm:'Permissionário Legal',orla:'Ordenamento da Orla',chk:'Check-in Seguro'};if(!q)return;
 var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
 var js=function(u){return new Promise(function(ok,no){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)})};
 var carrega=function(){return ca||(ca=js(q.dataset.a).then(function(){return js(q.dataset.b)}).then(function(){return PQ.abrir(HUBPW())}).then(function(f){F=f}).catch(function(e){ca=null;throw e}))};
 var vai=function(t){try{sessionStorage.setItem('bm-q',t)}catch(e){}location.href='pesquisa.html'};
 var mostra=function(){var R=PQ.achar(F,q.value);if(!R){o.innerHTML='';return}var T=R.m.concat(R.p,R.c),L=T.slice(0,6);
  o.innerHTML=L.length?'<p>'+T.length+(T.length===1?' resultado':' resultados')+'</p>'+L.map(function(f,i){var m=[];f.r.forEach(function(r){if(m.indexOf(N[r.m])<0)m.push(N[r.m])});var b=[];f.r.forEach(function(r){(r.bx||[]).forEach(function(x){if(b.indexOf(x)<0)b.push(x)})});
   return '<button type="button" class="hqi" data-i="'+i+'"><b>'+esc(f.n)+'</b>'+esc(m.join(' · '))+(b.length&&!f.bo?' · box '+esc(b.join(' e ')):'')+(f.nf&&f.nf.length?' · '+esc(f.nf.join(', ')):'')+'</button>'}).join('')+(T.length>6?'<button type="button" class="hqi" data-t="1"><b>Ver os '+T.length+' resultados →</b></button>':''):'<p>Nada encontrado. Tente só uma parte do nome ou os números do CPF, do CNPJ ou do auto.</p>';
  o.onclick=function(e){var b=e.target.closest('.hqi');if(!b)return;if(b.dataset.t)return vai(q.value);var f=L[+b.dataset.i];vai(f.bo?'box '+f.r[0].bx[0]:f.n)}};
 q.addEventListener('focus',function(){carrega().catch(function(){})});
 q.addEventListener('input',function(){if(F)return mostra();o.innerHTML='<p>Abrindo a pesquisa…</p>';carrega().then(mostra).catch(function(){o.innerHTML='<p>Não consegui abrir a pesquisa. Confira a internet e tente de novo.</p>'})});
 q.addEventListener('keydown',function(e){if(e.key==='Enter'&&q.value.trim().length>1){e.preventDefault();vai(q.value)}})}
function open(d){
 document.body.classList.add('open');
 var h=new Date().getHours(),g=h<5?'Boa noite':h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
 document.getElementById('gate').remove();
 var hi=document.getElementById('hi');hi.hidden=false;document.getElementById('greet').textContent=g+', equipe! 🌴';
 chips(d);busca();if(d.upd)document.getElementById('upd').textContent=d.upd;document.getElementById('mods').hidden=false;var gchk=function(){if(window.HUBG&&HUBG()){demandas().catch(function(){dmOk=false});['mod-gest','mod-pn'].forEach(function(i){var mg=document.getElementById(i);if(mg)mg.hidden=false})}if(window.HUBE&&HUBE()){var me=document.getElementById('mod-ep');if(me)me.hidden=false}};gchk();[300,1000,2500].forEach(function(t){setTimeout(gchk,t)});
 var ft=document.getElementById('foot');if(ft)ft.hidden=false;
 document.getElementById('sair').addEventListener('click',function(){HUBOUT();location.replace(location.pathname+'?sair='+Date.now())});
}
async function tryPw(p){var key=await BM.key(p,HUB.s,HUB.n);var d=await BM.open(HUB,key);open(d);return true}
var saved=HUBPW();
if(saved){try{await tryPw(saved);return}catch(e){HUBOUT()}}
BM.wire(tryPw);
})();
