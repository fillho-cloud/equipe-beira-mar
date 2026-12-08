/* cripto compartilhada: PBKDF2-SHA256 -> AES-GCM-256 */
(function(){
var u8=function(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})};
window.BM={
 u8:u8,
 key:async function(pw,saltB64,n){var k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt:u8(saltB64),iterations:n,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['decrypt'])},
 open:async function(enc,key){var pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:u8(enc.i)},key,u8(enc.c));return JSON.parse(new TextDecoder().decode(pt))},
 wire:function(onPw){ /* liga o formulário de senha */
  var f=document.getElementById('gate'),pw=document.getElementById('pw'),msg=document.getElementById('msg'),go=document.getElementById('go'),eye=document.getElementById('eye'),rem=document.getElementById('rem');
  eye.addEventListener('click',function(){var on=eye.getAttribute('aria-pressed')!=='true';eye.setAttribute('aria-pressed',String(on));pw.type=on?'text':'password';pw.focus({preventScroll:true})});
  if(!window.crypto||!crypto.subtle){msg.textContent='Este navegador não abre a página. Use Chrome ou Safari atualizados.';go.disabled=true;return}
  f.addEventListener('submit',async function(e){e.preventDefault();msg.textContent='';go.disabled=true;go.textContent='Abrindo…';
   var p=pw.value.trim(),ok=false,keep=rem.checked;try{p=await HUBTRY(p);ok=await onPw(p)}catch(_){ok=false}
   if(ok){HUBSET(p,keep)}
   else{msg.textContent='Senha incorreta. Confira e tente de novo.';go.disabled=false;go.textContent='Entrar';pw.select()}});
  if(matchMedia('(hover:hover)').matches)pw.focus();
 }
};
})();
