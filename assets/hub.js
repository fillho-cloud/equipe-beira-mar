(async function(){
var hub;
function chips(d){document.querySelectorAll('.chips[data-k]').forEach(function(ul){var a=d.chips[ul.dataset.k]||[];ul.innerHTML=a.map(function(t){return '<li>'+t.replace(/</g,'&lt;')+'</li>'}).join('')})}
function open(d){
 document.body.classList.add('open');
 var h=new Date().getHours(),g=h<5?'Boa noite':h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
 document.getElementById('gate').remove();
 var hi=document.getElementById('hi');hi.hidden=false;document.getElementById('greet').textContent=g+', equipe! 🌴';
 chips(d);if(d.upd)document.getElementById('upd').textContent=d.upd;document.getElementById('mods').hidden=false;var gchk=function(){if(window.HUBG&&HUBG()){['mod-gest','mod-pn'].forEach(function(i){var mg=document.getElementById(i);if(mg)mg.hidden=false})}if(window.HUBE&&HUBE()){var me=document.getElementById('mod-ep');if(me)me.hidden=false}};gchk();[300,1000,2500].forEach(function(t){setTimeout(gchk,t)});
 var ft=document.getElementById('foot');if(ft)ft.hidden=false;
 document.getElementById('sair').addEventListener('click',function(){HUBOUT();location.replace(location.pathname+'?sair='+Date.now())});
}
async function tryPw(p){var key=await BM.key(p,HUB.s,HUB.n);var d=await BM.open(HUB,key);open(d);return true}
var saved=HUBPW();
if(saved){try{await tryPw(saved);return}catch(e){HUBOUT()}}
BM.wire(tryPw);
})();
