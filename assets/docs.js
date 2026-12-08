(async function(){
var MIME={pdf:'application/pdf',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',ods:'application/vnd.oasis.opendocument.spreadsheet',md:'text/markdown;charset=utf-8'};
var key,esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var ck={};try{ck=JSON.parse(localStorage.getItem('bm-pend')||'{}')}catch(_){}
function render(d){
 document.getElementById('lockwrap').remove();document.getElementById('docs').hidden=false;
 var gh='';d.grupos.forEach(function(g){
  gh+='<section class="sec" style="--c:'+g.cor+'"><h2><i></i>'+esc(g.titulo)+'</h2><div class="flist">';
  g.arquivos.forEach(function(a){gh+='<div class="file" style="--c:'+g.cor+'"><div class="ext">'+a.tipo.toUpperCase()+'</div><div class="finfo"><b>'+esc(a.nome)+(a.gest?' 🔒':'')+'</b><span>'+esc(a.desc)+' · '+esc(a.tam)+'</span></div><button class="fbtn" data-id="'+a.id+'" data-t="'+a.tipo+'" data-n="'+esc(a.nome)+'" data-p="'+(a.parts||0)+'" data-g="'+(a.gest?1:0)+'">'+(a.tipo==='pdf'?'Abrir':'Baixar')+'</button></div>'});
  gh+='</div></section>'});
 document.getElementById('files').innerHTML=gh;
 var ph='';d.pendencias.forEach(function(g){ph+='<h3>'+esc(g.titulo)+'</h3>';g.itens.forEach(function(it){var id=g.id+'-'+it.k;ph+='<label><input type="checkbox" data-k="'+id+'"'+(ck[id]?' checked':'')+'><span>'+it.t+'</span></label>'})});
 document.getElementById('pend').innerHTML=ph;
 document.getElementById('pend').addEventListener('change',function(e){var k=e.target.dataset.k;if(!k)return;ck[k]=e.target.checked;try{localStorage.setItem('bm-pend',JSON.stringify(ck))}catch(_){}});
 document.getElementById('files').addEventListener('click',async function(e){var b=e.target.closest('.fbtn');if(!b)return;
  var old=b.textContent,w=null;b.disabled=true;b.textContent='Abrindo…';if(b.dataset.t==='pdf'){try{w=window.open('','_blank')}catch(_){}}
  try{var np=+(b.dataset.p||0),buf;if(np){var ps=[],tl=0;for(var k=0;k<np;k++){var x=new Uint8Array(await (await fetch('files/'+b.dataset.id+'.bin.'+k)).arrayBuffer());ps.push(x);tl+=x.length}buf=new Uint8Array(tl);var o=0;ps.forEach(function(x){buf.set(x,o);o+=x.length})}else{var r=await fetch('files/'+b.dataset.id+'.bin');buf=new Uint8Array(await r.arrayBuffer())}
   var kk=b.dataset.g==='1'?await HUBGKEY():key;var pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},kk,buf.slice(12));
   var t=b.dataset.t,blob=new Blob([pt],{type:MIME[t]||'application/octet-stream'}),url=URL.createObjectURL(blob);
   if(t==='pdf'){if(w){w.location.href=url}else{location.href=url}}
   else{var a=document.createElement('a');a.href=url;a.download=b.dataset.n;document.body.appendChild(a);a.click();a.remove()}
   setTimeout(function(){URL.revokeObjectURL(url)},60000)}
  catch(err){if(w)try{w.close()}catch(_){}alert('Não consegui abrir o arquivo. Tente de novo.')}
  b.disabled=false;b.textContent=old});
 document.getElementById('sair').addEventListener('click',function(){HUBOUT();location.replace('index.html')});
}
async function tryPw(p){key=await BM.key(p,DOCS.s,DOCS.n);var d=await BM.open(DOCS,key);
 var o=await HUBOV();if(o&&o.docs){o.docs.forEach(function(x){var g=d.grupos.filter(function(y){return y.titulo===x.g})[0];if(!g){g={titulo:x.g,cor:x.cor||'#555',arquivos:[]};d.grupos.push(g)}x.a.forEach(function(a){a.gest=1;g.arquivos.push(a)})});await HUBFULL('docs',null)}
 render(d);return true}
var s=HUBPW();if(s){try{await tryPw(s);return}catch(e){HUBOUT()}}
BM.wire(tryPw);
})();
