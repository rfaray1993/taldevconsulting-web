document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
const closeMenu=()=>{menu?.setAttribute('aria-expanded','false');nav?.classList.remove('open')};
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open){closeMenu()}else{menu.setAttribute('aria-expanded','true');nav?.classList.add('open')}});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}});
document.addEventListener('click',e=>{if(nav?.classList.contains('open')&&!nav.contains(e.target)&&!menu?.contains(e.target))closeMenu()});
const language=document.querySelector('.language'),languageToggle=document.querySelector('.language-toggle'),languageOptions=document.querySelector('.language-options');
if(languageToggle&&languageOptions){
 const code=document.documentElement.lang.split('-')[0], labels={es:['Chile','Español','Selecciona tu ubicación','Buscar país o región','Global','Sitios por país','Sin resultados'],en:['Global','English','Select your location','Search country or region','Global','Local sites','No results'],de:['Deutschland','Deutsch','Standort auswählen','Land oder Region suchen','Global','Lokale Websites','Keine Ergebnisse'],pt:['Brasil','Português','Selecione sua localização','Buscar país ou região','Global','Sites locais','Nenhum resultado'],fr:['France','Français','Sélectionnez votre région','Rechercher un pays','Global','Sites locaux','Aucun résultat'],zh:['中国','简体中文','选择您的地区','搜索国家或地区','全球','本地网站','没有结果']};
 const l=labels[code]||labels.es, available=new Set(['es','en','de','pt','fr','zh']), lists={es:'AR BO CL CO CR CU DO EC SV GQ GT HN MX NI PA PY PE ES UY VE',en:'AG AU BS BB BZ BW CA DM FJ GM GH GD GY IN IE JM KE KI LS LR MT MH FM NA NR NZ NG PK PW PG PH RW KN LC VC WS SC SL SG SB ZA SS SD SZ TZ TO TT TV UG GB US VU ZM ZW',de:'AT BE DE LI LU CH',pt:'AO BR CV GQ GW MZ PT ST TL',fr:'BE BI CM CA CF TD KM CG CD CI DJ FR GQ GA GN HT LU MG ML MC NE RW SN SC CH TG VU',zh:'CN SG'};
 const native={es:'Español',en:'English',de:'Deutsch',pt:'Português',fr:'Français',zh:'简体中文'}, routes={es:'/',en:'/en/',de:'/de/',pt:'/pt/',fr:'/fr/',zh:'/zh/'};
 const page=location.pathname.endsWith('apps.html')?'apps.html':location.pathname.endsWith('privacy.html')?'privacy.html':'';
 const path=lang=>routes[lang]+page;
 const flag=cc=>String.fromCodePoint(...[...cc].map(c=>127397+c.charCodeAt(0)));
 const makeFlag=(cc,global=false)=>{const f=document.createElement('span');f.className='language-flag';f.setAttribute('aria-hidden','true');if(global){f.textContent='🌐';return f}const fallback=document.createElement('span');fallback.textContent=flag(cc);const img=document.createElement('img');img.src='https://flagcdn.com/w40/'+cc.toLowerCase()+'.png';img.alt='';img.width=24;img.height=18;img.decoding='async';fallback.setAttribute('aria-hidden','true');img.addEventListener('load',()=>{fallback.hidden=true});img.addEventListener('error',()=>img.remove());f.append(fallback,img);return f};
 const display=new Intl.DisplayNames([code],{type:'region'});
 const entries=new Map();
 for(const [lang,codes] of Object.entries(lists))for(const cc of codes.split(' ')){if(!entries.has(cc))entries.set(cc,[]);entries.get(cc).push(lang)}
 const sorted=[...entries].sort((a,b)=>display.of(a[0]).localeCompare(display.of(b[0]),code));
 const current=languageOptions.querySelector('[aria-current]'); const selected=current?.getAttribute('href')||path(code);
 const country={es:'CL',de:'DE',pt:'BR',fr:'FR',zh:'CN'}[code];
 languageToggle.replaceChildren();let activeCountry={es:'CL',de:'DE',pt:'BR',fr:'FR',zh:'CN'}[code];try{const saved=localStorage.getItem('taldev-country');if(saved==='GLOBAL'&&code==='en')activeCountry=null;else if(saved&&entries.get(saved)?.includes(code))activeCountry=saved}catch{} const globe=makeFlag(activeCountry, !activeCountry);const label=document.createElement('span');label.className='language-current-label';label.textContent=(activeCountry?display.of(activeCountry):l[0])+' · '+l[1];const short=document.createElement('span');short.className='language-code';short.textContent=code.toUpperCase();const arrow=document.createElement('span');arrow.className='language-arrow';arrow.textContent='⌄';arrow.setAttribute('aria-hidden','true');languageToggle.append(globe,label,short,arrow);
 languageOptions.replaceChildren();
 const heading=document.createElement('div');heading.className='language-heading';heading.textContent=l[2];languageOptions.append(heading);
 const search=document.createElement('input');search.type='search';search.placeholder=l[3];search.setAttribute('aria-label',l[3]);languageOptions.append(search);
 const list=document.createElement('div');list.className='language-list';languageOptions.append(list);
 const add=(cc,langs,global=false)=>{for(const lang of langs){if(!available.has(lang))continue;const a=document.createElement('a');a.href=path(lang);a.dataset.country=global?'GLOBAL':cc;a.lang=lang;a.hreflang=lang==='es'?'es-CL':lang==='de'?'de-DE':lang==='pt'?'pt-BR':lang;const name=global?l[4]:display.of(cc);a.dataset.search=[name,cc,native[lang]].join(' ').toLowerCase();const f=makeFlag(cc,global);const n=document.createElement('strong');n.textContent=name;const v=document.createElement('span');v.textContent=native[lang];a.append(f,n,v);if((global&&code==='en')||(!global&&cc===country&&lang===code)){a.setAttribute('aria-current','true');const tick=document.createElement('span');tick.textContent='✓';tick.setAttribute('aria-hidden','true');a.append(tick)}list.append(a)}};
 if(code!=='en'&&available.has(code))add(country||'CL',[code]);add('GB',['en'],true);
 const sub=document.createElement('h3');sub.textContent=l[5];list.append(sub);
 for(const [cc,langs] of sorted)add(cc,langs);
 const empty=document.createElement('p');empty.textContent=l[6];empty.hidden=true;list.append(empty);
 
 search.addEventListener('input',()=>{const q=search.value.trim().toLowerCase();let count=0;list.querySelectorAll('a').forEach(a=>{a.hidden=!!q&&!a.dataset.search.includes(q);if(!a.hidden)count++});empty.hidden=count!==0;sub.hidden=!!q});
 languageToggle.addEventListener('click',()=>{if(!languageOptions.hidden)search.focus()});
}

const closeLanguage=()=>{languageToggle?.setAttribute('aria-expanded','false');if(languageOptions)languageOptions.hidden=true};
languageToggle?.addEventListener('click',()=>{const open=languageToggle.getAttribute('aria-expanded')==='true';if(open)closeLanguage();else{languageToggle.setAttribute('aria-expanded','true');languageOptions.hidden=false}});
document.addEventListener('click',e=>{if(language&&!language.contains(e.target))closeLanguage()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&languageToggle?.getAttribute('aria-expanded')==='true'){closeLanguage();languageToggle.focus()}});
languageOptions?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('taldev-language',a.lang);localStorage.setItem('taldev-country',a.dataset.country||'GLOBAL')}catch{}}));
const messages={"fr":{"sending":"Envoi du message…","busy":"Envoi…","success":"Message envoyé ! Merci de nous avoir contactés.","error":"Impossible d’envoyer le message. Veuillez réessayer."},"zh":{"sending":"正在发送消息…","busy":"发送中…","success":"消息已发送！感谢您的联系。","error":"无法发送消息，请重试。"},"es":{"sending":"Enviando mensaje…","busy":"Enviando…","success":"¡Mensaje enviado! Gracias por contactarnos.","error":"No fue posible enviar el mensaje. Inténtalo nuevamente."},"en":{"sending":"Sending message…","busy":"Sending…","success":"Message sent! Thank you for contacting us.","error":"Unable to send your message. Please try again."},"de":{"sending":"Nachricht wird gesendet…","busy":"Wird gesendet…","success":"Nachricht gesendet! Vielen Dank für Ihre Kontaktaufnahme.","error":"Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut."},"pt":{"sending":"Enviando mensagem…","busy":"Enviando…","success":"Mensagem enviada! Obrigado pelo contato.","error":"Não foi possível enviar a mensagem. Tente novamente."}};
const lang=document.documentElement.lang.split('-')[0];
// Restore an explicitly selected language only on the bare Spanish home URL.
try{const saved=localStorage.getItem('taldev-language');const targets={en:'/en/',de:'/de/',pt:'/pt/',fr:'/fr/',zh:'/zh/'};if(lang==='es'&&location.pathname==='/'&&!location.hash&&targets[saved])location.replace(targets[saved]);}catch{}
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
