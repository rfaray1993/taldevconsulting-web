document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
const closeMenu=()=>{menu?.setAttribute('aria-expanded','false');nav?.classList.remove('open')};
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open){closeMenu()}else{menu.setAttribute('aria-expanded','true');nav?.classList.add('open')}});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}});
document.addEventListener('click',e=>{if(nav?.classList.contains('open')&&!nav.contains(e.target)&&!menu?.contains(e.target))closeMenu()});
const language=document.querySelector('.language'),languageToggle=document.querySelector('.language-toggle'),languageOptions=document.querySelector('.language-options');
const closeLanguage=()=>{languageToggle?.setAttribute('aria-expanded','false');if(languageOptions)languageOptions.hidden=true};
languageToggle?.addEventListener('click',()=>{const open=languageToggle.getAttribute('aria-expanded')==='true';if(open)closeLanguage();else{languageToggle.setAttribute('aria-expanded','true');languageOptions.hidden=false}});
document.addEventListener('click',e=>{if(language&&!language.contains(e.target))closeLanguage()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&languageToggle?.getAttribute('aria-expanded')==='true'){closeLanguage();languageToggle.focus()}});
languageOptions?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('taldev-language',a.lang)}catch{}}));
const messages={"es":{"sending":"Enviando mensaje…","busy":"Enviando…","success":"¡Mensaje enviado! Gracias por contactarnos.","error":"No fue posible enviar el mensaje. Inténtalo nuevamente."},"en":{"sending":"Sending message…","busy":"Sending…","success":"Message sent! Thank you for contacting us.","error":"Unable to send your message. Please try again."},"de":{"sending":"Nachricht wird gesendet…","busy":"Wird gesendet…","success":"Nachricht gesendet! Vielen Dank für Ihre Kontaktaufnahme.","error":"Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut."},"pt":{"sending":"Enviando mensagem…","busy":"Enviando…","success":"Mensagem enviada! Obrigado pelo contato.","error":"Não foi possível enviar a mensagem. Tente novamente."}};
const lang=document.documentElement.lang.split('-')[0];
// Restore an explicitly selected language only on the bare Spanish home URL.
try{const saved=localStorage.getItem('taldev-language');const targets={en:'/en/',de:'/de/',pt:'/pt/'};if(lang==='es'&&location.pathname==='/'&&!location.hash&&targets[saved])location.replace(targets[saved]);}catch{}
const msg=messages[lang]||messages.es;
const form=document.querySelector('#contact-form');
form?.addEventListener('submit',async e=>{
 e.preventDefault();if(!form.reportValidity())return;
 const status=document.querySelector('#form-status'),button=form.querySelector('button[type=submit]');
 if(!status||!button||button.disabled)return;
 const original=button.textContent;status.className='';status.textContent=msg.sending;button.disabled=true;button.textContent=msg.busy;form.setAttribute('aria-busy','true');
 try{
  const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(new FormData(form)),privacy_consent:form.elements.privacy_consent.checked})});
  let result={};try{result=await response.json()}catch{}
  if(!response.ok||!result.ok)throw Error(lang==='es'?(result.error||msg.error):msg.error);
  status.textContent=msg.success;status.className='success';form.reset();
 }catch(err){status.textContent=err.message||msg.error;status.className='error'}
 finally{button.disabled=false;button.textContent=original;form.removeAttribute('aria-busy')}
});
