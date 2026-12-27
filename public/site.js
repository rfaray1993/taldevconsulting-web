document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
const closeMenu=()=>{menu?.setAttribute('aria-expanded','false');nav?.classList.remove('open')};
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open){closeMenu()}else{menu.setAttribute('aria-expanded','true');nav?.classList.add('open')}});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}});
document.addEventListener('click',e=>{if(nav?.classList.contains('open')&&!nav.contains(e.target)&&!menu?.contains(e.target))closeMenu()});
const form=document.querySelector('#contact-form');
form?.addEventListener('submit',async e=>{
 e.preventDefault();if(!form.reportValidity())return;
 const status=document.querySelector('#form-status'),button=form.querySelector('button[type=submit]');
 if(!status||!button||button.disabled)return;
 const original=button.textContent;status.className='';status.textContent='Enviando mensaje…';button.disabled=true;button.textContent='Enviando…';form.setAttribute('aria-busy','true');
 try{
  const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(new FormData(form)),privacy_consent:form.elements.privacy_consent.checked})});
  let result={};try{result=await response.json()}catch{}
  if(!response.ok||!result.ok)throw Error(result.error||'No fue posible enviar el mensaje. Inténtalo nuevamente.');
  status.textContent='¡Mensaje enviado! Gracias por contactarnos.';status.className='success';form.reset();
 }catch(err){status.textContent=err.message||'No fue posible enviar el mensaje. Inténtalo nuevamente.';status.className='error'}
 finally{button.disabled=false;button.textContent=original;form.removeAttribute('aria-busy')}
});
