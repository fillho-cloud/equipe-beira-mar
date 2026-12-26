(async function(){
var hub;
function chips(d){document.querySelectorAll('.chips[data-k]').forEach(function(ul){var a=d.chips[ul.dataset.k]||[];ul.innerHTML=a.map(function(t){return '<li>'+t.replace(/</g,'&lt;')+'</li>'}).join('')})}
/* resumo dos prazos: contado no aparelho, pela data de hoje */
function prazos(L){var e=document.getElementById('pzh');if(!e||!L.length)return;var h=new Date();h=Date.UTC(h.getFullYear(),h.getMonth(),h.getDate());var dd=function(s){var p=s.split('/');return Math.round((Date.UTC(+p[2],p[1]-1,+p[0])-h)/864e5)};
 var v=0,s=0,d=0;L.forEach(function(x){var r=x[0]?dd(x[0]):null,f=x[1]?dd(x[1]):null,n=r!==null&&r>=0?r:f;if(n===null)return;if(n<0)v++;else if(n<=7)s++;else d++});
 e.innerHTML='<b>⏰ Prazos</b><span><strong>'+s+'</strong> '+(s===1?'vence':'vencem')+' nos próximos 7 dias · <strong>'+v+'</strong> '+(v===1?'vencido':'vencidos')+' · <strong>'+d+'</strong> mais adiante</span><i>Ver os prazos →</i>';e.hidden=false}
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
 chips(d);prazos(d.pz||[]);busca();if(d.upd)document.getElementById('upd').textContent=d.upd;document.getElementById('mods').hidden=false;var gchk=function(){if(window.HUBG&&HUBG()){['mod-gest','mod-pn'].forEach(function(i){var mg=document.getElementById(i);if(mg)mg.hidden=false})}if(window.HUBE&&HUBE()){var me=document.getElementById('mod-ep');if(me)me.hidden=false}};gchk();[300,1000,2500].forEach(function(t){setTimeout(gchk,t)});
 var ft=document.getElementById('foot');if(ft)ft.hidden=false;
 document.getElementById('sair').addEventListener('click',function(){HUBOUT();location.replace(location.pathname+'?sair='+Date.now())});
}
async function tryPw(p){var key=await BM.key(p,HUB.s,HUB.n);var d=await BM.open(HUB,key);open(d);return true}
var saved=HUBPW();
if(saved){try{await tryPw(saved);return}catch(e){HUBOUT()}}
BM.wire(tryPw);
})();
