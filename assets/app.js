(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const list=$('#messageList'), search=$('#messageSearch'), emailSearch=$('#emailSearch'), refresh=$('#refreshButton');
let timer, searchController, searchVersion=0;
document.addEventListener('click',event=>document.querySelectorAll('.account-menu[open]').forEach(menu=>{if(!menu.contains(event.target))menu.open=false;}));
document.addEventListener('keydown',event=>{if(event.key==='Escape')document.querySelectorAll('.account-menu[open]').forEach(menu=>{menu.open=false;menu.querySelector('summary')?.focus();});});
const theme=document.body.dataset.theme;
if(theme==='system'){
 const mq=matchMedia('(prefers-color-scheme: light)');
 const apply=()=>document.body.dataset.theme=mq.matches?'light':'dark';apply();mq.addEventListener('change',apply);
}
function localFilter(q){const v=q.trim().toLowerCase();let n=0;list?.querySelectorAll('.message-card').forEach(c=>{const hit=!v||(c.dataset.search||'').includes(v);c.hidden=!hit;if(hit)n++;});const t=$('#messageTotal');if(t)t.textContent=n;}
async function remoteSearch(q){return window.PrivateMailInbox?.refresh({query:q});}
search?.addEventListener('input',e=>{localFilter(e.target.value);searchVersion++;searchController?.abort();clearTimeout(timer);timer=setTimeout(()=>remoteSearch(e.target.value),180);});
emailSearch?.addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();document.querySelectorAll('#sidebarAliases [data-email]').forEach(el=>el.hidden=!!q&&!(el.dataset.email||'').includes(q));});
refresh?.addEventListener('click',async()=>{refresh.disabled=true;try{await window.PrivateMailInbox?.refresh({force:true});}finally{refresh.disabled=false}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal&&!modal.hidden){if(domainPicker?.open)domainPicker.open=false;else closeModal()}});
document.addEventListener('click',e=>{const card=e.target.closest('.message-card');if(card&&e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)card.classList.remove('unread');});
// Only the trusted, nonce-bearing mail document may resize its own iframe.
window.addEventListener?.('message',event=>{
 const data=event.data;
 if(!data||data.type!=='privatemail:resize'||!Number.isFinite(data.height)||data.height<1||data.height>250000)return;
 document.querySelectorAll('iframe.mime-frame[data-mail-channel]').forEach(frame=>{
  if(event.source!==frame.contentWindow||!frame.dataset.mailChannel||data.channel!==frame.dataset.mailChannel)return;
  frame.style.height=Math.ceil(data.height)+'px';
 });
});
document.querySelectorAll('iframe.mime-frame[data-mail-channel]').forEach(frame=>{
 const requestHeight=()=>frame.contentWindow?.postMessage?.({type:'privatemail:measure',channel:frame.dataset.mailChannel},'*');
 frame.addEventListener?.('load',requestHeight);requestHeight();
});
/* Address builder */
const modal=$('#aliasModal'),openers=$$('#createAliasButton, #createAliasButtonTop'),close=$('#aliasModalClose'),domain=$('#aliasDomain'),preview=$('#aliasPreview'),local=$('#aliasLocal'),form=$('#aliasForm'),error=$('#aliasFormError'),sort=$('#aliasSort'),aliasSearchEl=$('#aliasSearch'),aliasList=$('#aliasList'),aliasCount=$('#aliasCount');
const domainOptions=$('#domainOptions'),domainPicker=$('#domainPicker'),domainDisplay=$('#aliasDomainDisplay'),domainHint=$('#domainSelectionHint'),submitAlias=$('#aliasSubmit'),copyAlias=$('#aliasCopy');
const singleFields=$('#singleAddressFields'),bulkPanel=$('#bulkCreatePanel'),bulkCount=$('#bulkAliasCount'),bulkNames=$('#bulkAliasNames'),bulkCustomRow=$('#bulkCustomRow'),bulkNumberField=$('#bulkNumberField'),bulkTitle=$('#bulkPreviewTitle'),bulkList=$('#bulkPreviewList');
const deleteModal=$('#aliasDeleteModal'),deleteCancel=$('#aliasDeleteCancel'),deleteConfirm=$('#aliasDeleteConfirm'),deleteError=$('#aliasDeleteError');
let modalPreviousFocus,deletePreviousFocus,pendingDelete=null,deleteBusy=false,metaPromise=null,toastTimer,aliasRequestVersion=0;
let mode='random',createMode='single',resolvedDomain='',bulkEmails=[],bulkCustomDomains=[],domains=[...(domainOptions?.querySelectorAll('[data-domain]')||[])].map(x=>x.dataset.domain).filter(x=>x!=='__random__'),existingEmails=new Set();
const words=['frost','nova','orbit','pixel','ember','lunar','swift','cobalt','mint','echo','raven','cloud','maple','drift','vivid','spark','atlas','velvet','stone','wave','north','amber','silver','shadow','river','cosmic','moss','pearl','summit','terra','flare','cedar','violet','sonic','zenith','arctic','breeze','coral','dawn','meadow','opal','quartz','solar','storm','willow','aurora','glacier','comet','nebula','stellar','prism','marble','horizon','thunder','forest','ocean','twilight','sunrise','sunset','wildfire','raindrop','snowfall','starlight','moonbeam','sunstone','sapphire','emerald','onyx','jasper','topaz','garnet','ivory','indigo','azure','scarlet','crimson','bronze','copper','mystic','noble','radiant','tranquil','mellow','sterling','regal','lucid','serene','clever','brisk','nimble','daring','brave','bold','bright','bloom','petal','thistle','fern','acorn','birch'];
function randomIndex(length){if(!length)return 0;const values=new Uint32Array(1);if(globalThis.crypto?.getRandomValues){crypto.getRandomValues(values);return values[0]%length;}return Math.floor(Math.random()*length);}
function randDomain(){const candidates=domains.length>1?domains.filter(d=>d!==resolvedDomain):domains;return candidates[randomIndex(candidates.length)]||'';}
function randLocal(d){for(let i=0;i<100;i++){const first=words[randomIndex(words.length)],second=words[randomIndex(words.length)];const v=first+'.'+second+String(10+randomIndex(90));if(!existingEmails.has(`${v}@${d}`))return v;}return 'mail'+Date.now().toString(36);}
function validAddressName(v){return /^[a-z0-9](?:[a-z0-9._-]{0,62}[a-z0-9])?$/i.test(v)&&!v.includes('..');}
function parseBulkNames(){return String(bulkNames?.value||'').split(/[\r\n,]+/).map(x=>x.trim().toLowerCase()).filter(Boolean);}
function randomBulkDomain(){return domain?.value==='__random__'?domains[randomIndex(domains.length)]||'':(domains.includes(domain?.value)?domain.value:'');}
function uniqueLocal(d,used){for(let i=0;i<150;i++){const value=randLocal(d);if(!used.has(`${value}@${d}`)){used.add(`${value}@${d}`);return value;}}let value=`mail${Date.now().toString(36)}${used.size}`.slice(0,64);while(used.has(`${value}@${d}`))value=`mail${Date.now().toString(36)}${used.size++}`.slice(0,64);used.add(`${value}@${d}`);return value;}
function renderBulkPreview(){
 if(!bulkPanel||!bulkList)return;
 const custom=mode==='custom';if(bulkCustomRow)bulkCustomRow.hidden=!custom;if(bulkNumberField)bulkNumberField.hidden=custom;
 let names=[],invalidCustom=0;
 if(custom){names=parseBulkNames();const seen=new Set(existingEmails);bulkEmails=names.map((entry,index)=>{const parts=entry.split('@');if(parts.length>2){invalidCustom++;return '';}const name=parts[0];let host;if(parts.length===2)host=parts[1];else if(domain?.value==='__random__'){host=bulkCustomDomains[index]||randomBulkDomain();bulkCustomDomains[index]=host;}else host=domain?.value;const email=`${name}@${host}`;if(!validAddressName(name)||!domains.includes(host)||seen.has(email)){invalidCustom++;return '';}seen.add(email);return email;}).filter(Boolean);}
 else{
  const raw=Number(bulkCount?.value||5),count=Number.isInteger(raw)&&raw>=2&&raw<=50?raw:0,used=new Set(existingEmails);bulkEmails=[];
  for(let i=0;i<count;i++){const host=randomBulkDomain();if(!host){bulkEmails=[];break;}bulkEmails.push(`${uniqueLocal(host,used)}@${host}`);}
 }
 const count=custom?names.length:(Number(bulkCount?.value)||0);if(bulkTitle)bulkTitle.textContent=custom?`${bulkEmails.length} custom address${bulkEmails.length===1?'':'es'} to be created`:`${count||0} email addresses to be created`;
 bulkList.innerHTML=(bulkEmails.length?bulkEmails.map(email=>`<div class="bulk-preview-address">${esc(email)}</div>`).join(''):'<div class="bulk-preview-empty">'+(domains.length?'Enter valid custom addresses to preview.':'Add a receiving domain before creating addresses.')+'</div>')+(invalidCustom?'<div class="bulk-preview-error">Some entries are invalid, duplicated, or already exist.</div>':'');
 if(submitAlias){submitAlias.disabled=!bulkEmails.length||(custom&&bulkEmails.length!==names.length);const label=submitAlias.querySelector('span');if(label)label.textContent='Create addresses';}
}
function esc(v){return String(v??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));}
function toast(message){const el=$('#appToast');if(!el)return;clearTimeout(toastTimer);el.textContent=message;el.hidden=false;toastTimer=setTimeout(()=>el.hidden=true,3000);}
function setPreview(regenerate=false){
 if(!domain||!local||!preview)return;
 if(domain.value==='__random__'){if(!resolvedDomain||regenerate||!domains.includes(resolvedDomain))resolvedDomain=randDomain();}else resolvedDomain=domain.value;
 if(mode==='random'&&(regenerate||!local.value))local.value=randLocal(resolvedDomain);
 const name=local.value.trim().toLowerCase();
 preview.textContent=resolvedDomain?`${name||'yourname'}@${resolvedDomain}`:'No domains configured';
 if(submitAlias)submitAlias.disabled=!resolvedDomain||!validAddressName(name);
 if(copyAlias)copyAlias.disabled=!resolvedDomain||!validAddressName(name);
 if(domainHint)domainHint.textContent=domain.value==='__random__'?(domains.length>1?'A different domain is picked when you shuffle.':domains.length===1?'One configured domain is available.':'Add a receiving domain before creating an address.'):'This domain stays selected when you shuffle.';
 if(createMode==='multiple')renderBulkPreview();else if(submitAlias){const label=submitAlias.querySelector('span');if(label)label.textContent='Create address';}
}
function updateDomainChoice(){
 const selected=domain?.value||'__random__';
 if(domainDisplay)domainDisplay.textContent=selected==='__random__'?'Random domain':selected;
 domainOptions?.querySelectorAll('[data-domain]').forEach(button=>{const picked=button.dataset.domain===selected;button.classList.toggle('is-picked',picked);button.setAttribute('aria-pressed',String(picked));});
}
async function loadAliasMeta(){
 if(!window.PRIVATEMAIL?.aliasesApi)return;
 if(metaPromise)return metaPromise;
 metaPromise=(async()=>{
  const response=await fetch(window.PRIVATEMAIL.aliasesApi,{credentials:'same-origin',headers:{Accept:'application/json'}}),data=await response.json();
  if(!data.ok)throw new Error(data.error||'Unable to load your domains.');
  domains=(data.domains||[]).map(String);existingEmails=new Set((data.aliases||[]).map(x=>String(x.email).toLowerCase()));
  if(domainOptions)domainOptions.innerHTML='<button type="button" class="domain-option" data-domain="__random__"><span>Random domain</span><span class="domain-check" aria-hidden="true">✓</span></button>'+domains.map(d=>`<button type="button" class="domain-option" data-domain="${esc(d)}"><span>${esc(d)}</span><span class="domain-check" aria-hidden="true">✓</span></button>`).join('');
  if(domain&&domain.value!=='__random__'&&!domains.includes(domain.value))domain.value='__random__';
  updateDomainChoice();setPreview();
 })().finally(()=>metaPromise=null);
 return metaPromise;
}
function openModal(){
 if(!modal)return;const pageMode=typeof matchMedia==='function'&&matchMedia('(max-width:900px)').matches;document.body.classList.toggle('alias-create-page',pageMode);if(pageMode){document.querySelector('.workspace')?.append(modal);modal.querySelector('[role=dialog]')?.setAttribute('aria-modal','false');modal.querySelector('[role=dialog]')?.setAttribute('role','region');}modalPreviousFocus=document.activeElement;modal.hidden=false;window.dispatchEvent(new CustomEvent('privatemail:alias-state',{detail:{open:true}}));if(pageMode){const title=document.getElementById('createAliasTitle');title?.setAttribute('tabindex','-1');title?.focus();}else close?.focus();document.body.style.overflow='hidden';
 if(error){error.hidden=true;error.textContent='';}setPreview();updateDomainChoice();
 loadAliasMeta().catch(err=>{if(error){error.textContent=err.message;error.hidden=false;}});
 if(typeof history!=='undefined'){const url=new URL(location.href);if(pageMode)url.searchParams.set('create','1');else url.searchParams.delete('create');history.replaceState(null,'',url.pathname+url.search);}
}
function closeModal(){if(!modal)return;modal.hidden=true;if(typeof history!=='undefined'){const url=new URL(location.href);url.searchParams.delete('create');history.replaceState(null,'',url.pathname+url.search);}document.body.classList.remove('alias-create-page');window.dispatchEvent(new CustomEvent('privatemail:alias-state',{detail:{open:false}}));if(domainPicker)domainPicker.open=false;document.body.style.overflow='';modalPreviousFocus?.focus();}
openers.forEach(b=>b.addEventListener('click',openModal));close?.addEventListener('click',closeModal);$('#aliasCancel')?.addEventListener('click',closeModal);modal?.addEventListener('click',e=>{if(e.target===modal&&!document.body.classList.contains('alias-create-page'))closeModal();});
domainOptions?.addEventListener('click',e=>{const button=e.target.closest('[data-domain]');if(!button||!domain)return;domain.value=button.dataset.domain;resolvedDomain='';if(domainPicker)domainPicker.open=false;updateDomainChoice();setPreview();domainPicker?.querySelector('summary')?.focus();});
document.addEventListener('click',e=>{if(domainPicker?.open&&!domainPicker.contains(e.target))domainPicker.open=false;});
$$('.generator-tab').forEach(button=>button.addEventListener('click',()=>{
 mode=button.dataset.mode||'random';$$('.generator-tab').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
 if(local){local.readOnly=mode==='random';local.value='';if(mode==='custom'&&createMode==='single')local.focus();}
 const nameField=$('#aliasNameField');if(nameField)nameField.hidden=false;
 const shuffle=$('#aliasRegenerate');if(shuffle)shuffle.hidden=mode==='custom';setPreview(mode==='random');
}));
$$('.create-mode-tab').forEach(button=>button.addEventListener('click',()=>{
 createMode=button.dataset.createMode==='multiple'?'multiple':'single';$$('.create-mode-tab').forEach(tab=>{const active=tab===button;tab.classList.toggle('active',active);tab.setAttribute('aria-pressed',String(active));});
 if(singleFields)singleFields.hidden=createMode==='multiple';if(bulkPanel)bulkPanel.hidden=createMode!=='multiple';if(createMode==='multiple'){resetPreviewCopy();renderBulkPreview();}else setPreview();
}));
bulkCount?.addEventListener('input',renderBulkPreview);bulkNames?.addEventListener('input',renderBulkPreview);
function resetPreviewCopy(){if(!copyAlias)return;clearTimeout(copyAlias.copyFeedbackTimer);if(copyAlias.originalIcon)copyAlias.innerHTML=copyAlias.originalIcon;copyAlias.classList.remove('is-copied');copyAlias.setAttribute('aria-label','Copy email address');}
local?.addEventListener('input',()=>{resetPreviewCopy();setPreview();});$('#aliasRegenerate')?.addEventListener('click',()=>{resetPreviewCopy();if(mode==='custom'&&local)local.value=randLocal(resolvedDomain);setPreview(true);const button=$('#aliasRegenerate');if(button){button.classList.remove('is-regenerating');void button.offsetWidth;button.classList.add('is-regenerating');clearTimeout(button.feedbackTimer);button.feedbackTimer=setTimeout(()=>button.classList.remove('is-regenerating'),600);}if(preview){preview.classList.remove('just-generated');void preview.offsetWidth;preview.classList.add('just-generated');setTimeout(()=>preview.classList.remove('just-generated'),500);}});
copyAlias?.addEventListener('click',async()=>{if(!resolvedDomain||!validAddressName(local?.value||''))return;const address=preview.textContent;try{await navigator.clipboard.writeText(address);if(address!==preview.textContent)return;if(!copyAlias.originalIcon)copyAlias.originalIcon=copyAlias.innerHTML;copyAlias.innerHTML=aliasActionIcon('check');copyAlias.classList.add('is-copied');copyAlias.setAttribute('aria-label','Email address copied');clearTimeout(copyAlias.copyFeedbackTimer);copyAlias.copyFeedbackTimer=setTimeout(resetPreviewCopy,1600);}catch(_){if(error){error.textContent='Copy is unavailable. Select the email address to copy it.';error.hidden=false;}}});
form?.addEventListener('submit',async e=>{
 e.preventDefault();if(error)error.hidden=true;const name=local?.value.trim().toLowerCase()||'';
 if(createMode==='single'&&(!resolvedDomain||!domains.includes(resolvedDomain)||!validAddressName(name))){if(error){error.textContent='Choose a domain and enter a valid address name.';error.hidden=false;}return;}
 if(submitAlias)submitAlias.disabled=true;
 const fd=new FormData(form);fd.set('action','create');fd.set('domain',resolvedDomain);fd.set('local_part',name);
 try{let addresses=[`${local?.value.trim().toLowerCase()||''}@${resolvedDomain}`];if(createMode==='multiple'){addresses=bulkEmails.slice();if(addresses.length<2||addresses.length>50)throw new Error('Choose or enter between 2 and 50 addresses.');if(mode==='custom'&&addresses.length!==parseBulkNames().length)throw new Error('Check the custom addresses and try again.');}fd.set('action',createMode==='multiple'?'bulk_create':'create');fd.set('domain',resolvedDomain||domain?.value||'');if(createMode==='multiple'){fd.set('count',String(addresses.length));addresses.forEach(name=>fd.append('addresses[]',name));}else fd.set('local_part',local?.value.trim().toLowerCase()||'');const response=await fetch(window.PRIVATEMAIL.aliasesApi,{method:'POST',body:fd,credentials:'same-origin'}),data=await response.json();if(!data.ok)throw new Error(data.error||'Unable to create the address.');const created=createMode==='multiple'?(data.aliases||[]).map(x=>x.email):[data.alias.email];created.forEach(email=>existingEmails.add(String(email).toLowerCase()));await reloadAliases();showAliasSuccess(created);}
 catch(err){if(error){error.textContent=err.message;error.hidden=false;}if(submitAlias)submitAlias.disabled=false;}
});
function showAliasSuccess(addresses){
 let box=$('#aliasSuccessModal');
 if(!box){
  box=document.createElement('div');box.id='aliasSuccessModal';box.className='modal-backdrop alias-dialog-backdrop alias-success-backdrop';box.hidden=true;
  box.innerHTML='<section class="alias-success-card" role="dialog" aria-modal="true" aria-labelledby="aliasSuccessTitle" aria-describedby="aliasSuccessDescription"><svg class="alias-success-robot" viewBox="0 0 140 112" fill="none" aria-hidden="true"><path d="M70 8v10"/><circle cx="70" cy="6" r="3"/><rect x="24" y="20" width="92" height="72" rx="23"/><rect class="success-robot-screen" x="34" y="29" width="72" height="52" rx="15"/><path d="m51 49 4-5 5 5m20 0 4-5 5 5M54 62q16 19 32 0"/><path d="M24 45h-7v22h7m92-22h7v22h-7"/><rect x="78" y="67" width="45" height="32" rx="7"/><path d="m82 72 18 13 18-13"/></svg><h2 id="aliasSuccessTitle"></h2><p id="aliasSuccessDescription">Your new receiving addresses are ready.</p><div class="success-address-list" role="list"></div><button type="button" class="alias-success-okay">Okay</button></section>';
  document.body.append(box);
  box.querySelector('.alias-success-okay').addEventListener('click',()=>{box.hidden=true;if(createMode==='single'&&mode==='random'&&local)local.value='';setPreview(createMode==='single'&&mode==='random');});
  box.addEventListener('click',async event=>{const button=event.target.closest('[data-copy-created]');if(!button)return;const address=button.dataset.copyCreated||'';try{await navigator.clipboard.writeText(address);button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';button.setAttribute('aria-label','Copied '+address);button.classList.add('is-copied');clearTimeout(button.copyTimer);button.copyTimer=setTimeout(()=>{button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>';button.setAttribute('aria-label','Copy '+address);button.classList.remove('is-copied');},1600);}catch(_){toast('Copy is unavailable. Select the address to copy it.');}});
 }
 const count=addresses.length,title=box.querySelector('#aliasSuccessTitle'),description=box.querySelector('#aliasSuccessDescription'),list=box.querySelector('.success-address-list');
 title.textContent=count===1?'Address created':`${count} addresses created`;description.textContent=count===1?'Your new receiving address is ready.':'Your new receiving addresses are ready.';
 list.innerHTML=addresses.map(address=>`<div class="success-address-row" role="listitem"><span>${esc(address)}</span><button type="button" data-copy-created="${esc(address)}" aria-label="Copy ${esc(address)}" title="Copy address"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg></button></div>`).join('');box.hidden=false;box.querySelector('.alias-success-okay').focus();
}
/* Address list and in-app removal confirmation */
function aliasActionIcon(name){
 const paths={
  at:"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8\"/>",
  copy:"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"></rect><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>",
  inbox:"<path d=\"M22 12.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7.5\"/><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/><path d=\"M18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z\"/><circle cx=\"18\" cy=\"18\" r=\"3\"></circle><path d=\"m22 22-1.5-1.5\"/>",
  trash:"<path d=\"M10 11v3.123\"/><path d=\"M12 22c0-1.333.84-2.382 2.31-2.667 1.1-.213 2.236-.889 2.69-1.333\"/><path d=\"M14 11h.01\"/><path d=\"M17 22a4 4 0 0 1-.847-7.91c2.723-.587 3.621-.885 4.568-1.996a.253.253 0 0 1 .426.053c.46 1.067.853 2.459.853 4.353 0 3-2.239 5.5-5 5.5\"></path><path d=\"M19 6v2.483\"/><path d=\"M3 6h18\"/><path d=\"M8 22H7a2 2 0 0 1-2-2V6\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>",
  check:"<path d=\"M20 6 9 17l-5-5\"/>",
 };
 return `<svg class="pm-icon pm-icon-${name==='inbox'?'open-inbox':name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.at}</svg>`;
}
async function reloadAliases(){
 if(!aliasList||!window.PRIVATEMAIL?.aliasesApi)return;const version=++aliasRequestVersion,qs=new URLSearchParams({sort:sort?.value||'new',search:aliasSearchEl?.value||''});
 try{const response=await fetch(`${window.PRIVATEMAIL.aliasesApi}?${qs}`,{credentials:'same-origin'}),data=await response.json();if(!data.ok)throw new Error(data.error||'Unable to load addresses.');if(version!==aliasRequestVersion)return;
 if(aliasCount)aliasCount.textContent=data.count;
 aliasList.innerHTML=data.aliases.length?data.aliases.map(x=>`<article class="alias-card"><div class="alias-main"><div class="alias-avatar" aria-hidden="true">${aliasActionIcon('at')}</div><div><strong>${esc(x.email)}</strong><span class="alias-domain-caption">${esc(x.domain||'Receiving address')}</span></div></div><div class="alias-actions" role="group" aria-label="Address actions"><button type="button" class="alias-action copy-alias" data-email="${esc(x.email)}" aria-label="Copy email address" title="Copy address" data-tooltip="Copy address">${aliasActionIcon('copy')}</button><a class="alias-action alias-open" href="/?inbox=${Number(x.id)}" aria-label="Open address inbox" title="Open inbox" data-tooltip="Open inbox">${aliasActionIcon('inbox')}</a><button type="button" class="alias-action danger delete-alias" data-id="${Number(x.id)}" data-email="${esc(x.email)}" aria-label="Delete address" title="Delete address" data-tooltip="Delete address">${aliasActionIcon('trash')}</button></div></article>`).join(''):'<div class="alias-empty"><div>@</div><strong>No addresses found</strong><span>Create an address or try another search.</span></div>';
 }catch(err){toast(err.message);}
}
sort?.addEventListener('change',reloadAliases);let aliasSearchTimer;aliasSearchEl?.addEventListener('input',()=>{aliasRequestVersion++;clearTimeout(aliasSearchTimer);aliasSearchTimer=setTimeout(reloadAliases,180);});
function closeDelete(){if(!deleteModal||deleteBusy)return;deleteModal.hidden=true;pendingDelete=null;document.body.style.overflow='';deletePreviousFocus?.focus();}
deleteCancel?.addEventListener('click',closeDelete);deleteModal?.addEventListener('click',e=>{if(e.target===deleteModal)closeDelete();});
aliasList?.addEventListener('click',async e=>{
 const copy=e.target.closest('.copy-alias'),remove=e.target.closest('.delete-alias');
 if(copy){try{await navigator.clipboard.writeText(copy.dataset.email);toast('Email address copied');copy.innerHTML=aliasActionIcon('check');copy.classList.toggle('is-copied',true);copy.setAttribute('aria-label','Email address copied');copy.dataset.tooltip='Copied';clearTimeout(copy.copyFeedbackTimer);copy.copyFeedbackTimer=setTimeout(()=>{copy.innerHTML=aliasActionIcon('copy');copy.classList.toggle('is-copied',false);copy.setAttribute('aria-label','Copy email address');copy.dataset.tooltip='Copy address';},1600);}catch(_){toast('Copy is unavailable in this browser.');}}
 if(remove&&deleteModal){pendingDelete={id:remove.dataset.id,email:remove.dataset.email};deletePreviousFocus=remove;$('#aliasDeleteEmail').textContent=pendingDelete.email;if(deleteError)deleteError.hidden=true;deleteModal.hidden=false;document.body.style.overflow='hidden';deleteCancel?.focus();}
});
deleteConfirm?.addEventListener('click',async()=>{
 if(!pendingDelete||deleteBusy)return;deleteBusy=true;deleteConfirm.disabled=true;if(deleteError)deleteError.hidden=true;
 const fd=new FormData();fd.set('_csrf',$('#aliasForm input[name="_csrf"]')?.value||'');fd.set('action','delete');fd.set('id',pendingDelete.id);
 try{const response=await fetch(window.PRIVATEMAIL.aliasesApi,{method:'POST',body:fd,credentials:'same-origin'}),data=await response.json();if(!data.ok)throw new Error(data.error||'Unable to remove this address.');
 const email=pendingDelete.email;document.querySelectorAll('#sidebarAliases [data-email]').forEach(el=>{if(el.dataset.email===email.toLowerCase())el.remove();});deleteBusy=false;closeDelete();await reloadAliases();toast('Address removed. Received mail is unchanged.');}
 catch(err){if(deleteError){deleteError.textContent=err.message;deleteError.hidden=false;}}
 finally{deleteBusy=false;deleteConfirm.disabled=false;}
});

// Shared one-click copy controls for sidebar addresses and reader sender.
document.addEventListener('click',async event=>{
 const button=event.target.closest('[data-copy-email]');if(!button)return;
 try{
  await navigator.clipboard.writeText(button.dataset.copyEmail);
  if(button.closest?.('.reader-toolbar')){
   if(!button.dataset.copyIcon)button.dataset.copyIcon=button.innerHTML;
   clearTimeout(button.__copyTimer);button.classList.add('is-copied');
   button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg><span class="copy-tooltip">Copied</span>';
   button.__copyTimer=setTimeout(()=>{button.innerHTML=button.dataset.copyIcon;button.classList.remove('is-copied');},1600);
   return;
  }
  if(!button.dataset.copyIcon)button.dataset.copyIcon=button.innerHTML;
  if(button.__copyTimer)clearTimeout(button.__copyTimer);
  button.classList.add('is-copied');
  button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg><span class="copy-tooltip">Copied</span>';
  button.__copyTimer=setTimeout(()=>{button.innerHTML=button.dataset.copyIcon;button.classList.remove('is-copied');},1600);
 }catch(_){toast('Copy is unavailable. Please copy the address manually.');}
});
const messageDeleteModal=$('#messageDeleteModal');
// Address drawer, with keyboard focus restored to its trigger.
const drawer=$('#mailSidebar'),drawerToggle=$('#toggleAddressDrawer'),drawerClose=$('#closeAddressDrawer'),scrim=$('#addressScrim');
let drawerPreviousFocus;
function setAddressDrawer(open){
 if(!drawer||!drawerToggle)return;
 if(open)drawerPreviousFocus=document.activeElement;
 document.body.classList.toggle('addresses-open',open);
 drawerToggle.setAttribute('aria-expanded',String(open));
 if(scrim)scrim.hidden=!open;
 if(open){drawer.setAttribute('role','dialog');drawer.setAttribute('aria-modal','true');drawerClose?.focus();}
 else{drawer.removeAttribute('role');drawer.removeAttribute('aria-modal');drawerPreviousFocus?.focus();}
}
drawerToggle?.addEventListener('click',()=>setAddressDrawer(!document.body.classList.contains('addresses-open')));
drawerClose?.addEventListener('click',()=>setAddressDrawer(false));scrim?.addEventListener('click',()=>setAddressDrawer(false));
function trapFocus(event,container){
 const focusable=[...container.querySelectorAll('a[href],button:not([disabled]),input:not([hidden]),select,[tabindex="0"]')].filter(el=>el.getClientRects().length);
 if(!focusable.length)return;
 const first=focusable[0],last=focusable[focusable.length-1];
 if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
 else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
}
document.addEventListener('keydown',event=>{
 if(document.body.classList.contains('addresses-open')){
  if(event.key==='Escape')setAddressDrawer(false);
  if(event.key==='Tab')trapFocus(event,drawer);
 }else if(messageDeleteModal&&!messageDeleteModal.hidden){if(event.key==='Tab')trapFocus(event,messageDeleteModal);}
 else if(deleteModal&&!deleteModal.hidden){if(event.key==='Escape')closeDelete();if(event.key==='Tab')trapFocus(event,deleteModal);}
 else if(modal&&!modal.hidden&&!document.body.classList.contains('alias-create-page')&&event.key==='Tab')trapFocus(event,modal);
});
if(drawerToggle&&typeof matchMedia==='function')matchMedia('(min-width:901px)').addEventListener('change',event=>{if(event.matches)setAddressDrawer(false);});
const routeParams=new URLSearchParams(location.search);
if(routeParams.get('create')==='1'&&modal)openModal();
if(routeParams.get('focus')==='search')search?.focus();
if(routeParams.get('created')==='1')toast('Your new address is ready.');

})();
