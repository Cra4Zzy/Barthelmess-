'use strict';
const catalogIds=['radlader','kompaktbagger','traktor','aufsitzmaeher'];
const machineNames={radlader:'Radlader',kompaktbagger:'Kompaktbagger',traktor:'Agrartraktor',aufsitzmaeher:'Aufsitzmäher'};
const categories={radlader:'Bau',kompaktbagger:'Bau',traktor:'Agrar',aufsitzmaeher:'Garten'};
const storageKey='barthelmess-merkliste-v1';
function readSaved(){try{const v=JSON.parse(localStorage.getItem(storageKey)||'[]');return new Set(Array.isArray(v)?v.filter(x=>catalogIds.includes(x)):[])}catch{return new Set()}}
let saved=readSaved();let toastTimer;
function toast(message){const el=document.querySelector('.toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),2700)}
function syncSaved(){document.querySelectorAll('[data-saved-count]').forEach(el=>el.textContent=String(saved.size));document.querySelectorAll('[data-save]').forEach(el=>{const id=el.dataset.save;const active=saved.has(id);el.setAttribute('aria-pressed',String(active));el.textContent=el.classList.contains('detail-save')?(active?'Gemerkt':'Merken'):(active?'♥':'♡');el.setAttribute('aria-label',machineNames[id]+(active?' von Merkliste entfernen':' merken'))})}
function persistSaved(){try{localStorage.setItem(storageKey,JSON.stringify([...saved]))}catch{toast('Merkliste für diese Sitzung aktualisiert. Browserspeicher ist nicht verfügbar.')}}
document.addEventListener('click',event=>{const target=event.target.closest('[data-save]');if(!target)return;const id=target.dataset.save;if(!catalogIds.includes(id))return;const removed=saved.has(id);removed?saved.delete(id):saved.add(id);persistSaved();syncSaved();toast(removed?'Maschine von der Merkliste entfernt.':'Maschine auf die Merkliste gesetzt.');if(document.querySelector('#machine-results'))applyFilters()});
window.addEventListener('storage',event=>{if(event.key===storageKey){saved=readSaved();syncSaved();if(document.querySelector('#machine-results'))applyFilters()}});syncSaved();
const menuButton=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
function closeMenu(){menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Menü öffnen');nav.classList.remove('open')}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Menü schließen':'Menü öffnen');nav.classList.toggle('open',open)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menuButton.focus()}});document.addEventListener('click',e=>{if(!e.target.closest('.header'))closeMenu()});window.addEventListener('resize',()=>{if(window.innerWidth>980)closeMenu()});
const header=document.querySelector('.header');let scrollQueued=false;window.addEventListener('scroll',()=>{if(scrollQueued)return;scrollQueued=true;requestAnimationFrame(()=>{header.classList.toggle('scrolled',window.scrollY>35);scrollQueued=false})},{passive:true});header.classList.toggle('scrolled',window.scrollY>35);
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js');const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.07});document.querySelectorAll('.reveal').forEach((el,index)=>{el.style.transitionDelay=el.classList.contains('machine-card')?(index%3)*65+'ms':'0ms';el.classList.add('pending');observer.observe(el)})}
const params=new URLSearchParams(location.search);let currentCategory=['Bau','Garten','Agrar'].includes(params.get('kategorie'))?params.get('kategorie'):'Alle';let onlySaved=params.get('merkliste')==='1';
function normalized(value){return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()}
function filterMachines(ids,category,search,savedOnly,savedSet){const q=normalized(search);return ids.filter(id=>(category==='Alle'||categories[id]===category)&&(!savedOnly||savedSet.has(id))&&normalized(machineNames[id]+' '+categories[id]+' '+({radlader:'Lader Erdbewegung Materialumschlag',kompaktbagger:'Bagger Erdarbeiten Landschaftsbau',traktor:'Landwirtschaft Transport Schlepper',aufsitzmaeher:'Rasenmäher Grünflächen Grundstückspflege'}[id])).includes(q))}
function applyFilters(){const results=document.querySelector('#machine-results');if(!results)return;const search=document.querySelector('#machine-search').value;const sort=document.querySelector('#sort').value;const found=filterMachines(catalogIds,currentCategory,search,onlySaved,saved);if(sort!=='default')found.sort((a,b)=>machineNames[a].localeCompare(machineNames[b],'de')*(sort==='za'?-1:1));const cards=Array.from(results.children);found.forEach(id=>{const card=cards.find(c=>c.dataset.id===id);results.append(card)});cards.forEach(card=>{card.hidden=!found.includes(card.dataset.id);if(!card.hidden){card.classList.remove('pending');card.classList.add('visible')}});results.hidden=!found.length;document.querySelector('#empty-results').hidden=found.length>0;document.querySelector('#result-count').textContent=found.length+' '+(found.length===1?'Maschine':'Maschinen')+(onlySaved?' auf der Merkliste':'');document.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===currentCategory)));document.querySelector('.saved-filter').setAttribute('aria-pressed',String(onlySaved));const url=new URL(location.href);currentCategory==='Alle'?url.searchParams.delete('kategorie'):url.searchParams.set('kategorie',currentCategory);onlySaved?url.searchParams.set('merkliste','1'):url.searchParams.delete('merkliste');history.replaceState(null,'',url.pathname+url.search+url.hash)}
if(document.querySelector('#machine-results')){document.querySelectorAll('[data-category]').forEach(btn=>btn.addEventListener('click',()=>{currentCategory=btn.dataset.category;applyFilters()}));document.querySelector('.saved-filter').addEventListener('click',()=>{onlySaved=!onlySaved;applyFilters()});document.querySelector('#machine-search').addEventListener('input',applyFilters);document.querySelector('#sort').addEventListener('change',applyFilters);const reset=()=>{currentCategory='Alle';onlySaved=false;document.querySelector('#machine-search').value='';document.querySelector('#sort').value='default';applyFilters()};document.querySelector('#reset-filters').addEventListener('click',reset);document.querySelectorAll('[data-reset]').forEach(el=>el.addEventListener('click',reset));applyFilters()}
const form=document.querySelector('#inquiry-form');let inquiryText='';
if(form){const machine=params.get('maschine');if(catalogIds.includes(machine)){form.elements.maschine.value=machine;form.elements.anliegen.value='Maschinenanfrage';form.elements.nachricht.value='Guten Tag, ich interessiere mich für die Maschine „'+machineNames[machine]+'“. Bitte senden Sie mir weitere Informationen zu Verfügbarkeit, Zustand und Preis.'}const concern=params.get('anliegen');if(['Maschinenanfrage','Besichtigung','Suchanfrage','Allgemeine Frage'].includes(concern))form.elements.anliegen.value=concern;const localDate=new Date();const pad=x=>String(x).padStart(2,'0');form.elements.termin.min=localDate.getFullYear()+'-'+pad(localDate.getMonth()+1)+'-'+pad(localDate.getDate());const counter=document.querySelector('#message-count');const count=()=>counter.textContent=String(form.elements.nachricht.value.length);form.elements.nachricht.addEventListener('input',count);count();form.addEventListener('submit',event=>{event.preventDefault();form.elements.name.setCustomValidity(form.elements.name.value.trim()?'':'Bitte geben Sie Ihren Namen ein.');form.elements.nachricht.setCustomValidity(form.elements.nachricht.value.trim().length>=10?'':'Bitte beschreiben Sie Ihr Anliegen mit mindestens 10 Zeichen.');if(!form.reportValidity())return;const data=new FormData(form);const review=document.querySelector('#review-data');review.replaceChildren();const values=[['Anliegen',data.get('anliegen')],['Maschine',machineNames[data.get('maschine')]||'Keine bestimmte Maschine'],['Name',data.get('name').trim()],['Unternehmen',data.get('firma').trim()],['E-Mail',data.get('email').trim()],['Telefon',data.get('telefon').trim()],['Postleitzahl',data.get('plz')],['Wunschtermin',data.get('termin')],['Nachricht',data.get('nachricht').trim()]].filter(([,v])=>v);values.forEach(([key,value])=>{const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=key;dd.textContent=value;row.append(dt,dd);review.append(row)});inquiryText='ANFRAGE AN BARTHELMESS MASCHINENHANDEL\nDiese Datei wurde noch nicht versendet.\n\n'+values.map(([k,v])=>k+': '+v).join('\n\n')+'\n\nBitte per E-Mail an barthelmess.maschinenhandel@gmx.de schicken.\n';form.hidden=true;document.querySelector('#inquiry-review').hidden=false;document.querySelectorAll('.form-progress>span').forEach((el,i)=>el.classList.toggle('active',i===1));document.querySelector('#download-feedback').textContent='';document.querySelector('#inquiry-review h2').setAttribute('tabindex','-1');document.querySelector('#inquiry-review h2').focus({preventScroll:true});document.querySelector('.form-panel').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})});['name','nachricht'].forEach(key=>form.elements[key].addEventListener('input',()=>form.elements[key].setCustomValidity('')));document.querySelector('#edit-inquiry').addEventListener('click',()=>{form.hidden=false;document.querySelector('#inquiry-review').hidden=true;document.querySelectorAll('.form-progress>span').forEach((el,i)=>el.classList.toggle('active',i===0));form.querySelector('[name=anliegen]:checked')?.focus()});document.querySelector('#download-inquiry').addEventListener('click',()=>{const blob=new Blob(['\ufeff'+inquiryText],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='Barthelmess-Maschinenanfrage.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);document.querySelector('#download-feedback').textContent='Die Textdatei wurde zum Speichern bereitgestellt. Es wurde keine Anfrage versendet.'})}
document.querySelectorAll('[data-enlarge]').forEach(button=>button.addEventListener('click',()=>{let dialog=document.querySelector('.image-dialog');if(!dialog){dialog=document.createElement('dialog');dialog.className='image-dialog';dialog.setAttribute('aria-label','Vergrößertes Beispielbild');const image=document.createElement('img');image.alt='Vergrößertes Symbolfoto';const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','Bild schließen');close.addEventListener('click',()=>dialog.close());const caption=document.createElement('p');caption.textContent='Symbolfoto, keine Maschine aus dem Bestand';dialog.append(image,close,caption);document.body.append(dialog);dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>button.focus())}dialog.querySelector('img').src=button.dataset.enlarge;dialog.showModal()}));

const mailButton=document.querySelector('#mail-inquiry');
if(mailButton)mailButton.addEventListener('click',()=>{const subject=form.elements.anliegen.value+(form.elements.maschine.value?': '+machineNames[form.elements.maschine.value]:'');mailButton.href=mailButton.href.split('?')[0]+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(inquiryText.split('\n\n').slice(1,-1).join('\n').replace(/\n/g,'\r\n'))});
const purchase=document.querySelector('#purchase');
if(purchase){
  const picker=purchase.querySelector('#pictures'),notice=purchase.querySelector('#notice');
  const previews=purchase.querySelector('#previews'),submit=purchase.querySelector('[type=submit]');
  const live=purchase.dataset.send==='enabled' && location.protocol==='https:';
  if(live){submit.textContent='Maschine anbieten';notice.textContent='Ihre Anfrage und Fotos werden per E-Mail weitergeleitet.'}
  let photos=[],pending=false;
  function paint(){
    previews.replaceChildren();
    photos.forEach(({file,url},index)=>{
      const b=document.createElement('button'),img=new Image();
      b.type='button'; b.setAttribute('aria-label',file.name+' entfernen');
      img.alt=file.name; img.src=url; b.append(img,'Entfernen ×');
      b.onclick=()=>{URL.revokeObjectURL(url);photos.splice(index,1);paint();notice.textContent='Foto entfernt.'};
      previews.append(b);
    });
  }
  picker.onchange=async()=>{
    const batch=Array.from(picker.files);picker.value='';
    if(!batch.length)return;
    const additions=[];
    pending=true;submit.disabled=picker.disabled=true;
    try{
      if(batch.length+photos.length>3)throw Error('Bitte wählen Sie insgesamt höchstens drei Fotos aus.');
      for(const file of batch){
        if(!['image/jpeg','image/webp','image/png'].includes(file.type)||file.size>5000000)throw Error('Bitte wählen Sie JPG, PNG oder WebP mit höchstens 5 MB je Foto.');
        const url=URL.createObjectURL(file),img=new Image();
        additions.push({file,url});img.src=url;
        await img.decode().catch(()=>{throw Error('Dieses Bild lässt sich nicht öffnen.')});
        if(img.naturalWidth*img.naturalHeight>24000000)throw Error('Bitte verkleinern Sie das Bild auf maximal 24 Megapixel.');
      }
      photos.push(...additions);paint();notice.textContent=photos.length+' von 3 Fotos ausgewählt.';
    }catch(error){additions.forEach(x=>URL.revokeObjectURL(x.url));notice.textContent=error.message}
    finally{pending=false;submit.disabled=picker.disabled=false}
  };
  purchase.onsubmit=async e=>{
    e.preventDefault();
    if(pending)return;
    const data=new FormData(purchase);
    if([...data.values()].some(v=>!v.trim())){notice.textContent='Bitte füllen Sie alle Pflichtfelder aus.';return}
    if(!live){notice.textContent='Vorschau ohne Versand: '+data.get('subject')+', '+photos.length+(photos.length===1?' Foto':' Fotos')+', Rückruf unter '+data.get('phone');return}
    photos.forEach(x=>data.append('photos',x.file));
    const controls=Array.from(purchase.elements);controls.forEach(x=>x.disabled=true);
    pending=true;notice.textContent='Anfrage wird übertragen …';
    try{
      const response=await fetch(purchase.action,{method:'POST',body:data});
      if(!response.ok||!(await response.json()).sent)throw Error();
      photos.forEach(x=>URL.revokeObjectURL(x.url));photos=[];paint();purchase.reset();
      notice.textContent='Vielen Dank! Ihre Anfrage wurde zum Versand angenommen.';
    }catch{notice.textContent='Versand nicht bestätigt. Bitte prüfen Sie Ihre Angaben oder melden Sie sich telefonisch.'}
    finally{pending=false;controls.forEach(x=>x.disabled=false)}
  };
}
const optionsPanel=document.querySelector('#options');
if(optionsPanel){
 const get=id=>optionsPanel.querySelector('#'+id);
 const machines=JSON.parse(document.querySelector('#examples').textContent);
 const choose=get('choose'),amount=get('amount'),state=get('state');
 machines.forEach(m=>{choose.add(new Option(m.name));m.amount=Number(m.price.replace(/\D/g,''));m.state='Verfügbar'});
 function showExample(){
   const m=machines[choose.selectedIndex];
   m.amount=amount.value;m.state=state.value;
   get('summary').textContent=m.name+', '+(amount.value&&amount.validity.valid?Number(m.amount).toLocaleString('de-DE')+' €':'Preis offen')+', '+m.state;
   get('message').textContent='Guten Tag Herr Barthelmeß, ich interessiere mich für die Maschine „'+m.name+'“. Ist eine Besichtigung möglich?';
 }
 choose.onchange=()=>{
   const m=machines[choose.selectedIndex];amount.value=m.amount;state.value=m.state;
   get('sample').src=window.previewPhotos?.[m.image]||'../assets/'+m.image+'.webp';showExample();
 };
 amount.oninput=state.onchange=showExample;
 get('lang').onchange=()=>get('translated').textContent=['Maschinen entdecken','Explore machinery','Zobacz maszyny'][get('lang').selectedIndex];
 choose.onchange();get('lang').onchange();
}
