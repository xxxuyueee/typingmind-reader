// TypingMind Reader 0.4.3 — privacy mobile edition
(() => {
'use strict';
const key='tm-reader-private-v1';
function start(){
 if(document.getElementById(key))return;
 const host=document.createElement('div'),css=document.createElement('style');
 host.id=key; document.body.append(host);document.head.append(css);
 const root=host.attachShadow({mode:'open'});
 const themes={"moss": ["FAF7F2 EFEEE6 DFE8DB FFFCF8 393E36 74896C 52674E", "18251F 202F27 304939 24362D E8EEE4 A1C5A1 B3CAB4"], "apricot": ["FCF8F0 F5EBDD F3DFCC FFFCF8 493B30 C18560 925537", "2A211E 362925 523A30 3C2E28 F6E9DA E3A47C E9B999"], "ember": ["F3F2EE E9E8E2 E0E2D9 FCFCF9 353733 737E65 56604F", "262725 20211F 3B443A 30312E F5F0EB 9BAA90 C2C5BB"]};
 const mode=matchMedia('(prefers-color-scheme: dark)');
 root.innerHTML=`<style>
 :host{all:initial;font:16px -apple-system,sans-serif}
 *{box-sizing:border-box}button,select,dialog{font:inherit;background:var(--paper);color:var(--text);border:1px solid var(--edge);border-radius:14px;padding:10px}
 button,select{min-height:44px}
 dialog{position:fixed;inset:auto 0 0;margin:0 auto;width:min(100%,470px);max-width:100%;max-height:86dvh;overflow:auto;padding:18px 20px calc(20px + env(safe-area-inset-bottom));border-radius:24px 24px 0 0}
 dialog::backdrop{background:#18130e50}
 label,header,footer{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 0}
 input{accent-color:var(--edge);width:50%;min-height:35px}input[type=checkbox]{width:23px}p{font-family:var(--face);padding:12px;background:var(--bubble);border-radius:14px;margin:14px 0}small{display:block;line-height:1.5}
 </style><dialog aria-label="阅读设置"><header><b>阅读设置 · 0.4.3</b><button id="done">完成</button></header>
 <label>主题<select id="theme"><option value="moss">青苔</option><option value="apricot" selected>杏陶</option><option value="ember">余烬</option></select></label>
 <label>显示模式<select id="scheme"><option value="light">浅色</option><option value="dark">深色</option><option value="auto">跟随系统</option><option value="classic">日杏陶 · 夜余烬</option></select></label>
 <label>字体<select id="face"><option value="book">经典书籍</option><option value="print">复古铅印</option></select></label>
 <p>窗外还下着雨，晚安。<br>Good night, sweet dreams.</p>
 <label>字号 <output></output><input id="size" type="range" min="16" max="25" value="18"></label>
 <label>行距 <output></output><input id="leading" type="range" min="26" max="48" value="33"></label>
 <label>浓度 <output></output><input id="stroke" type="range" min="0" max="0.4" step="0.02" value="0.2"></label>
 <small id="status" role="status">正在检查本地素材…</small><footer><button id="choose">导入本地素材包</button><button id="erase">移除素材</button></footer><input type="file" hidden id="asset"><small>素材仅保存在这台设备。若清除网站数据，请重新导入。</small>
 <footer><button id="reset">重置</button><label>恢复原界面<input type="checkbox" id="off"></label></footer></dialog>`;
 const $=id=>root.getElementById(id),panel=root.querySelector('dialog'),controls=[...root.querySelectorAll('select,input:not([type=file])')];
  const entry=document.createElement('button');
 entry.type='button';entry.id='folio-appearance';entry.textContent='Folio · 阅读与字体　›';
 const openPanel=()=>{if(!panel.open)panel.showModal()};
 entry.onclick=openPanel;
 entry.style.cssText='display:block;width:100%;min-height:44px;margin:8px 0;padding:10px 12px;border:1px solid currentColor;border-radius:12px;text-align:start;font:500 16px -apple-system,sans-serif;cursor:pointer';
 const skip='[data-element-id="chat-space-background"],[data-message-role],.prose,[contenteditable],textarea,pre,code,[data-element-id="side-bar-background"],[data-element-id="workspace-bar"]';
 function mount(){
  const scopes=document.querySelectorAll('[data-element-id="main-content-area"],[role=dialog],main,[data-element-id="settings-container"]');
  for(const area of scopes){
   if(area.closest(skip))continue;
   const labels=[...area.querySelectorAll('label,span,div,p,h2,h3,button,summary,dt')].filter(e=>e!==entry&&!e.closest(skip)&&e.childElementCount<5&&e.getClientRects().length);
   const find=re=>labels.find(e=>Array.from(e.childNodes).some(n=>n.nodeType===3&&re.test(n.nodeValue.trim())));
   const width=find(/^(Chat content width|聊天内容宽度|聊天內容寬度|对话内容宽度)$/i);
   const app=find(/^(App theme|应用主题|應用程式主題|应用程序主题)$/i);
   const appearance=find(/^(Appearance|外观|外觀)$/i);
   if(!(width&&(app||appearance)))continue;
   let row=width;
   for(let n=0;n<5&&row&&row!==area;n++,row=row.parentElement){
    if(app&&row.contains(app))break;
    if(row.querySelector('select,button,[role=combobox],[aria-haspopup],input')||row.matches('label')&&row.nextElementSibling?.matches('select,button')){
     if(row.matches('label'))row=row.parentElement;
     if(row.nextElementSibling!==entry)row.after(entry);return;
    }
   }
   const fallback=width.closest('label')?.parentElement||width.parentElement;
   if(fallback&&fallback!==area&&fallback.nextElementSibling!==entry)fallback.after(entry);
   return;
  }
  if(entry.isConnected)entry.remove();
 }
 let frame=0;
 function schedule(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;mount()})}
 const navWatch=new MutationObserver(changes=>{
  if(changes.some(m=>!m.target.closest?.(skip)&&m.target!==entry))schedule();
 });
 navWatch.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open','aria-expanded','hidden']});
 document.addEventListener('click',e=>{
  const button=e.target.closest?.('button,[role=button],summary');
  if(button&&!button.closest(skip))schedule();
 },true);
 // Non-floating backup if the app changes its settings layout.
 let timer;
 function cancel(){clearTimeout(timer)}
 document.addEventListener('pointerdown',e=>{
  cancel();
  if(e.target.closest?.('[data-element-id="workspace-tab-settings"]'))timer=setTimeout(openPanel,850);
 },true);
 for(const event of ['pointerup','pointercancel','pointermove'])document.addEventListener(event,cancel,true);
 schedule();
$('done').onclick=()=>panel.close();
 function read(){return Object.fromEntries(controls.map(e=>[e.id,e.type==='checkbox'?e.checked:e.value]))}
 const initial=read();
 function set(obj){for(const e of controls){const v=obj[e.id];if(typeof v==='boolean'&&e.type==='checkbox')e.checked=v;
 else if(typeof v==='string'&&(e.type==='range'||[...e.options||[]].some(o=>o.value===v)))e.value=v}}
 try{
  const saved=JSON.parse(localStorage.getItem(key)||'{}');
  if(!saved.scheme)saved.scheme=saved.theme==='auto'?'classic':saved.theme==='ember'?'dark':'light';
  if(saved.theme==='auto')saved.theme='apricot';
  set(saved);
 }catch{}
 $('theme').addEventListener('input',()=>{if($('scheme').value==='classic')$('scheme').value='auto'});
 const fonts=[],sizes=[121372,194992,24444088,1206,26638,19050,4372,4452,171],expected='0dec33abba46b82233c47180fb8be6008667aad32228b2c7c3c6e1d072137ec3';
 let pending=false;
 const status=msg=>{$('status').textContent=msg};
 const total=sizes.reduce((a,b)=>a+b,0);
 function storePack(op,bytes){
  return new Promise((resolve,reject)=>{
   const req=indexedDB.open('FolioPrivateAssets-v1',1);
   req.onupgradeneeded=()=>req.result.createObjectStore('assets');
   req.onerror=()=>reject(req.error);
   req.onsuccess=()=>{
    const db=req.result,tx=db.transaction('assets',op==='read'?'readonly':'readwrite'),s=tx.objectStore('assets');
    const result=op==='read'?s.get('pack'):op==='save'?s.put(bytes,'pack'):s.delete('pack');
    tx.oncomplete=()=>{db.close();resolve(result.result)};
    tx.onabort=()=>{db.close();reject(tx.error)};
   };
  });
 }
 function clearAssets(){
  for(const font of fonts)document.fonts.delete(font);
  fonts.length=0;

 }
 async function activate(bytes,save){
  if(bytes.byteLength!==total)throw Error('size');
  const digest=await crypto.subtle.digest('SHA-256',bytes);
  if(Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')!==expected)throw Error('digest');
  let pos=0;
  const parts=sizes.map(n=>{const part=new Uint8Array(bytes,pos,n);pos+=n;return part});
  const loaded=await Promise.all(['Sorts Mill Goudy','IM Fell English','Huiwen-mincho'].map((name,i)=>new FontFace(name,parts[i]).load()));
  if(save)await storePack('save',bytes);
  clearAssets();
  for(const font of loaded){document.fonts.add(font);fonts.push(font)}
  status('本地素材已启用 · 3 款字体');apply();
 }
 async function task(fn){
  if(pending)return;
  pending=true;$('choose').disabled=$('erase').disabled=true;
  try{await fn()}catch(e){status(['size','digest'].includes(e.message)?'素材包不匹配，请选择原始 Folio-Assets.folio 文件。':'未完成，请检查可用空间及网站存储权限，再试一次。')}
  finally{pending=false;$('choose').disabled=$('erase').disabled=false}
 }
 function restorePack(){return task(async()=>{
  const bytes=await storePack('read');
  if(bytes)await activate(bytes,false);
  else status('请选择 Folio-Assets.folio。导入前使用系统字体。');
 })}
 $('choose').onclick=()=>$('asset').click();
 $('asset').onchange=()=>task(async()=>{
  const file=$('asset').files[0];$('asset').value='';
  if(!file)return;
  if(file.size!==total)throw Error('size');
  status('正在校验素材…');await activate(await file.arrayBuffer(),true);
 });
 $('erase').onclick=()=>task(async()=>{
  await storePack('erase');clearAssets();apply();status('本地素材已移除，可再次导入。');
 });

 const phrases=[['Pondering','Pondered'],['Gathering my thoughts','Gathered my thoughts'],['Chewing on this','Chewed on this']];
 const selector='details[data-element-id="thinking-block"]';
 const picks=new WeakMap(),ids=new Map();
 let last=-1,active=false;
 const statusSel='[data-element-id="assistant-activity-status"]', groupSel='[data-activity-message-uuids]';
 const controlsSel=selector+','+statusSel;
 function outerFor(box){
  const row=box.closest('[data-element-id="response-block"]');
  if(!row)return null;
  let prev=row.previousElementSibling;
  const id=row.getAttribute('data-element-key');
  while(prev?.matches('[data-element-id="response-block"]')&&id&&prev.getAttribute('data-element-key')===id)prev=prev.previousElementSibling;
  if(!prev?.matches(groupSel))return null;
  const keys=prev.getAttribute('data-activity-message-uuids').trim().split(/\s+/);
  if(id&&keys[0]&&!keys.includes(id))return null;
  return prev.querySelector(statusSel+'[aria-expanded="true"]');
 }
 function unnest(box){
  if(box.hasAttribute('data-folio-nested')){
   if(box.dataset.folioNested==='closed')box.open=false;
   delete box.dataset.folioNested;
  }
 }
 function labelThinking(box){
  const outer=box.matches(statusSel);
  const summary=outer?box:box.querySelector(':scope > summary'),label=summary?.firstElementChild;
  if(!label)return;
  const raw=(label.textContent||'').trim();
  if(outer&&!/^(Thinking(?:…|\.{3})?|Thought for\s+.+|思考中[.…。]*|已思考\s*.*|思考了\s*.*)$/i.test(raw)){
   delete box.dataset.folioTitle;delete box.dataset.folioBusy;return;
  }
  if(!outer){
   const parent=outerFor(box);
   if(parent?.dataset.folioTitle){
    if(!box.hasAttribute('data-folio-nested'))box.dataset.folioNested=box.open?'open':'closed';
    box.open=true;return;
   }
   unnest(box);
  }
  const id=outer?box.closest(groupSel)?.getAttribute('data-activity-message-uuids')?.trim().split(/\s+/)[0]:box.closest('[data-element-id="response-block"]')?.getAttribute('data-element-key');
  let pick=picks.get(box)??(id?ids.get(id):undefined);
  if(pick===undefined){pick=(last+1+Math.floor(Math.random()*(last===-1?3:2)))%3;last=pick}
  picks.set(box,pick);
  if(id){if(ids.size>=500)ids.delete(ids.keys().next().value);ids.set(id,pick)}
  const time=raw.match(/(?:\d+\s*m\s*)?<?\s*\d+(?:[.,]\d+)?\s*(?:seconds?|s|秒)/i)?.[0].trim().replace(/\s*(seconds?|秒)$/i,'s');
  const done=outer?box.getAttribute('aria-busy')==='false':!!time||/^Thought for|^已思考/i.test(raw)||!!box.nextElementSibling?.matches('p,ul,ol,h1,h2,h3,pre,blockquote,table');
  summary.dataset.folioTitle=phrases[pick][done?1:0]+(done?(time?' · '+time:''):'…');
  summary.dataset.folioBusy=String(!done);
 }
 function refresh(){
  document.querySelectorAll(statusSel).forEach(labelThinking);
  document.querySelectorAll(selector).forEach(labelThinking);
 }
 let tick=0;
 const watcher=new MutationObserver(records=>{
  if(!tick&&records.some(m=>{
   const node=m.target.nodeType===1?m.target:m.target.parentElement;
   if(node?.closest(statusSel+',summary[data-element-id="thinking-block-toggle-button"],details[data-element-id="thinking-block"] > summary'))return true;
   if(m.type!=='childList')return false;
   if(m.previousSibling?.matches?.(selector))return true;
   return [...m.addedNodes,...m.removedNodes].some(n=>n.nodeType===1&&(n.matches(controlsSel)||n.querySelector(controlsSel)));
  }))tick=requestAnimationFrame(()=>{tick=0;if(active)refresh()});
 });
 function thinking(on){
  if(active===on)return;active=on;
  if(on){refresh();watcher.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-busy','aria-expanded']})}
  else{watcher.disconnect();document.querySelectorAll('[data-folio-nested]').forEach(unnest);document.querySelectorAll('[data-folio-title]').forEach(e=>{delete e.dataset.folioTitle;delete e.dataset.folioBusy})}
 }
 function apply(){
 const s=read(),classic=s.scheme==='classic';
 const dark=s.scheme==='dark'||((s.scheme==='auto'||classic)&&mode.matches);
 const name=classic?(dark?'ember':'apricot'):s.theme;
 if(classic)$('theme').value=name;
 const [bg,side,bubble,input,text,accent,muted]=themes[name][Number(dark)].split(' ').map(v=>'#'+v);
 panel.style.colorScheme=dark?'dark':'light';
 const print=s.face==='print',latin=print?'IM Fell English':'Sorts Mill Goudy';
 const face='"'+latin+'",Georgia,"Hiragino Mincho ProN","AppleMyungjo",'+(print?'"Huiwen-mincho",':'')+'"Songti SC",serif';
 const stack=face.replace('"Hiragino Mincho ProN","AppleMyungjo",','').replace('serif','"Hiragino Mincho ProN","AppleMyungjo","PingFang SC","Apple Color Emoji",serif');
 for(const [k,v] of Object.entries({paper:bg,text,edge:accent,bubble,face:stack}))host.style.setProperty('--'+k,v);
 const leading=Math.max(+s.leading,+s.size+6);$('leading').value=leading;
 for(const e of root.querySelectorAll('input[type=range]'))e.previousElementSibling.textContent=e.value+' px';
 const type='font-family:'+stack+'!important;font-size:'+s.size+'px!important;line-height:'+leading+'px!important;-webkit-text-stroke:'+s.stroke+'px currentColor!important;color:'+text+'!important';
 root.querySelector('p').style.cssText=type;
 const el=id=>'[data-element-id="'+id+'"]',msg=':is('+el('ai-response')+','+el('user-message')+')';
 const list='html body :is(html body *)[data-element-id]:is('+['side-bar-background','sidebar-beginning-part','sidebar-middle-part','sidebar-chat-item','custom-chat-item','selected-chat-item','chat-folder','chat-folder-item','workspace-bar','search-chats-bar','search-results-list'].map(el).join(',')+')';
 const top='html body :is('+['chat-space-beginning-part','chat-space-end-part','current-chat-title','chat-input-actions','chat-input-textbox-container','chat-header-more-menu','model-picker-menu','model-picker-menu-button','chat-input-options-menu','chat-conversation-starter-item'].map(el).join(',')+')';
 const page=':is([data-element-id="main-content-area"],[data-element-id="settings-container"],main):not([data-element-id="chat-space-background"],:has([data-element-id="chat-space-background"]),[data-message-role] *)';

 const rule=dark?({moss:'#405B4B',apricot:'#654C40',ember:'#52584D'})[name]:({moss:'#D7D9CF',apricot:'#E6D8CA',ember:'#D5D6CE'})[name];
 entry.style.backgroundColor=bubble;entry.style.color=text;
 css.textContent=s.off?'':`
 ${el('chat-space-background')},${el('chat-space-middle-part')}{background-color:${bg}!important;color:${text}!important}
 ${el('side-bar-background')},${el('nav-sidebar-container')}{background-color:${side}!important;color:${text}!important}
 ${el('user-message')}{background-color:${bubble}!important;border-radius:16px!important}
 ${el('ai-response')}{background-color:${bg}!important}
 ${msg},${msg} :is(p,li,blockquote,td,th,.prose):not(pre *){${type}}
 ${msg} :is(h1,h2,h3,h4,strong){color:${text}!important;font-family:${stack}!important}
 ${msg} :is(pre,code,button,svg,math,.katex){-webkit-text-stroke:0!important}
 ${msg} :is([lang|=ja]){font-family:"Hiragino Mincho ProN","Hiragino Mincho Pro",serif!important}
 ${msg} [lang|=ko]{font-family:"AppleMyungjo",serif!important}
 ${msg} [lang|=ru]{font-family:Georgia,serif!important;-webkit-text-stroke:0!important}
 ${el('chat-input-textbox')},${el('chat-input-textbox-container')}{background-color:${input}!important;color:${text}!important}
 ${el('chat-input-textbox')}{font-family:${stack}!important;font-size:${s.size}px!important}
 ${el('send-button')}{background-color:${accent}!important;color:${bg}!important}
html body :is([data-element-id="nav-sidebar-container"],[data-element-id="side-bar-background"],[data-element-id="workspace-bar"],[data-element-id="chat-space-background"],[data-element-id="main-content-area"],[data-element-id="model-picker-menu"],[data-element-id="chat-header-more-menu"],[data-element-id="chat-input-options-menu"]){
 --sidebar-color:${side}!important;--workspace-color:${side}!important;--sidebar-menu-color:${input}!important;--main-dark-color:${bg}!important;--main-dark-popup-color:${input}!important;--brand-color:${accent}!important;--main-accent-color:${accent}!important;
 color-scheme:${dark?'dark':'light'};caret-color:${text}!important}
${list},html body :is([data-element-id="nav-sidebar-container"],[data-element-id="nav-container"]){background:${side}!important;color:${text}!important;border-color:${rule}!important}
${list} :is(div,button,span,a,p,time,label,h1,h2,h3,h4,small,strong,em,li,ul,section,header,footer,nav,summary,mark,input,textarea,[role=button]):not(svg *){
 color:${text}!important;-webkit-text-fill-color:currentColor!important;border-color:${rule}!important;--tw-ring-color:${rule}!important}
${list} :is(div,button,a,p,li,ul,section,header,footer,nav,span):not(svg *):not([data-element-id="chat-item-tags-list"] *){background-color:transparent!important;background-image:none!important}
${list} :is([data-element-id="custom-chat-item"],[data-element-id="selected-chat-item"],[data-element-id="chat-folder"]),html body :is([data-element-id="custom-chat-item"],[data-element-id="selected-chat-item"],[data-element-id="chat-folder"]){font: 16px/1.45 ${stack}!important;border-radius:12px!important}
${list} :is([data-element-id="selected-chat-item"],[aria-selected=true],[data-element-id="custom-chat-item"]:active,[data-element-id="chat-folder"]:active,mark),html body [data-element-id="selected-chat-item"]{background:${bubble}!important;box-shadow:inset 3px 0 ${accent}!important}
${list} :is(input,textarea),${list} [data-element-id="new-chat-button-in-side-bar"],html body [data-element-id="search-chats-bar"]{background:${input}!important;color:${text}!important;border-radius:14px!important}
${list} :is(input,textarea)::placeholder,${top} :is(input,textarea)::placeholder{color:${muted}!important;-webkit-text-fill-color:${muted}!important;opacity:1!important}
${list} :is(time,[data-element-id="chat-date-info"]),${list} [class*="text-xs"]{color:${muted}!important}
html body :is([data-element-id="chat-space-background"],[data-element-id="chat-space-beginning-part"],[data-element-id="chat-space-middle-part"],[data-element-id="chat-space-end-part"],.dynamic-chat-content-container),html body [data-element-id="chat-space-background"] div:has(> [data-element-id="chat-space-beginning-part"]){background:${bg}!important;color:${text}!important}
${top},${top} :is(button,span,div,p,a,input,textarea,label,li,strong):not(svg *):not([data-element-id="send-button"]):not([data-element-id="send-button"] *){color:${text}!important;border-color:${rule}!important;--tw-ring-color:${rule}!important}
${top} :is(div,span,button,li):is([class*="bg-white"],[class*="bg-slate-"],[class*="bg-gray-"],[class*="bg-black"]):not([data-element-id="send-button"]){background-color:transparent!important}
html body [data-element-id="chat-space-beginning-part"]{border-bottom:1px solid ${rule}!important}
html body :is([data-element-id="current-chat-title"],[data-element-id="model-picker-menu-button"],[data-element-id="model-picker-model-item"],[data-element-id="model-picker-menu-item"],[data-element-id="chat-conversation-starter-item"]){font-family:${stack}!important;font-variant-numeric:lining-nums!important}
html body :is([data-element-id="model-picker-menu"],[data-element-id="chat-input-options-menu"],[data-element-id="chat-header-more-menu"],[data-element-id="chat-conversation-starter-item"]){background:${input}!important;border:1px solid ${rule}!important;border-radius:16px!important}
${top} :is([aria-selected=true],[data-focus],[data-element-id="model-picker-model-item"]:active){background:${bubble}!important}
html body [data-element-id="chat-space-end-part"] :is(form,div):has(> [data-element-id="chat-input-textbox-container"]),html body [data-element-id="chat-input-textbox-container"],html body [data-element-id="chat-space-end-part"] [data-element-id="chat-input-textbox-container"] :is(div:has([data-element-id="chat-input-textbox"]),[data-element-id="chat-input-actions"]),html body [data-element-id="chat-space-end-part"] [data-element-id="chat-input-actions"]{background:${input}!important;border-radius:16px!important;--tw-ring-color:${rule}!important}
html body [data-element-id="chat-input-textbox-container"]{box-shadow:0 0 0 1px ${rule}!important}
html body [data-element-id="chat-space-end-part"] [data-element-id="send-button"]{background:${accent}!important;color:${bg}!important}
html body [data-element-id="ai-response"]{--tw-prose-body:${text}!important;--tw-prose-bold:${text}!important;--tw-prose-headings:${text}!important;--tw-prose-links:${muted}!important}
html body [data-element-id="ai-response"] :is(a,blockquote){color:${muted}!important;border-color:${accent}!important}
html body [data-element-id="ai-response"] :is(hr,td,th,tr){border-color:${rule}!important}
html body [data-element-id="ai-response"] :not(pre)>code{background:${bubble}!important;color:${text}!important}
html body [data-element-id="ai-response"] li::marker{color:${accent}!important}
html body [data-element-id="response-block"]:is([data-message-role="assistant"],[data-message-role="user"]):not(:has([data-element-id="response-select-panel"])){
 padding-inline:4px!important;margin-block:6px!important}
html body [data-element-id="response-block"] [data-element-id="chat-avatar-container"]:has(:is([data-element-id="message-assistant-avatar-button"],[data-element-id="message-user-avatar-button"])),
html body [data-element-id="response-block"] :is([data-element-id="message-user-avatar-button"],[data-element-id="message-assistant-avatar-button"]){display:none!important}
html body [data-element-id="response-block"] [data-element-id="user-message"]{
 box-sizing:border-box!important;display:block!important;width:fit-content!important;max-width:86%!important;
 margin:5px 0 9px auto!important;padding:10px 16px!important;border:0!important;box-shadow:none!important;
 background:${bubble}!important;color:${text}!important;-webkit-text-fill-color:currentColor!important;
 border-radius:20px 20px 6px 20px!important;overflow-wrap:anywhere!important;white-space:pre-wrap!important;
 line-height:${Math.max(+s.size+6,leading-4)}px!important}
html body [data-element-id="user-message"] > div{color:inherit!important;font:inherit!important;background:transparent!important}
html body [data-element-id="response-block"] [data-element-id="ai-response"]{background:transparent!important;border:0!important;padding:0!important;box-shadow:none!important}
html body [data-element-id="ai-response"] > p:first-child{margin-top:0!important}
html body [data-element-id="ai-response"] > p:last-child{margin-bottom:0!important}

html body ${selector} > summary[data-folio-title]{display:inline-flex!important;align-items:center;gap:6px!important;min-height:36px;cursor:pointer;list-style:none}
html body ${selector} > summary[data-folio-title] > span:first-child,html body ${selector} summary::-webkit-details-marker{display:none!important}
html body ${selector} > summary[data-folio-title]::before{content:"✦";color:${accent};font-size:14px}
html body ${selector} > summary[data-folio-title]::after{content:attr(data-folio-title);order:1;font-variant-numeric:lining-nums}
html body ${selector} > summary[data-folio-title] > span:nth-child(2){order:2}
html body ${selector} > div{border:0!important;background:none!important;padding:0!important}
html body ${selector} > div > [data-element-id="thinking-block-collapse-button"]{display:none!important}
html body ${selector} :is(summary,div,p,li,ul,ol,blockquote,.prose):not(pre *,em *,i *,strong *,b *){font-family:${stack}!important;font-size:15px!important;line-height:25px!important;font-style:normal!important;font-weight:400!important;color:${muted}!important;-webkit-text-stroke:0!important}
html body ${selector} :is(em,i){font-style:italic!important}
html body ${selector} :is(strong,b){font-weight:700!important}
@media(prefers-reduced-motion:no-preference){@keyframes folioPulse{50%{opacity:.4}}html body ${selector} > summary[data-folio-busy="true"]::before{animation:folioPulse 2s ease-in-out infinite}}
html body ${page}{background-color:${bg}!important;color:${text}!important;--secondary-bg-color:${side}!important;--tertiary-bg-color:${input}!important}
html body ${page} :is(section,article,main,header,div,button,li,aside,nav):is([class*="bg-gray-"],[class*="bg-slate-"],[class*="bg-zinc-"],[class*="bg-neutral-"],[class*="bg-white"],[class*="bg-[--"],[class*="bg-black/"]):not([role=switch],[class*="bg-red-"],[class*="bg-green-"],[class*="bg-blue-"],[class*="hover:bg-"]:not([class^="bg-"],[class*=" bg-"],[class*="dark:bg-"])){background-color:${side}!important;color:${text}!important}
html body ${page} :is(h1,h2,h3,h4,label,legend,dt,dd,th,td,[class*="text-gray-"],[class*="text-slate-"],[class*="text-zinc-"],[class*="text-white"],[class*="text-black"]):not(svg *,[class*="bg-red-"],[class*="bg-green-"],[class*="bg-blue-"],[class*="text-red-"],[class*="text-green-"],[role=switch]){color:${text}!important}
html body ${page} :is(h1,h2){font-family:${stack}!important}
html body ${page} :is([class*="border-gray-"],[class*="border-slate-"],[class*="border-white"],hr){border-color:${rule}!important}
html body ${page} :is(select,textarea,input:not([type=checkbox],[type=radio],[type=range],[type=color],[type=hidden])){background:${input}!important;color:${text}!important;caret-color:${text};border-color:${rule}!important;--tw-ring-color:${rule}!important}
html body ${page} :is(input,textarea)::placeholder{color:${muted}!important;opacity:1}
html body ${page} :is(button,a,[role=tab]):is([class*="text-blue-"],[aria-selected=true]){color:${muted}!important;border-color:${accent}!important}
html body ${page} :is(button,a,[role=button]):is([class^="bg-blue-"],[class*=" bg-blue-"],[class*="bg-[color:var(--brand"]):not([role=switch]),html body ${page} #folio-appearance{background:${bubble}!important;color:${text}!important;border-color:${accent}!important}
html body ${page} button:is([class^="bg-blue-"],[class*=" bg-blue-"]) span{color:inherit!important}
${list} [data-element-id="new-chat-button-in-side-bar"],${list} [data-element-id^="workspace-tab-"]:is([aria-selected=true],[aria-current=page],[class*=" bg-white/"],[class*=" bg-slate-900/"]){background:${bubble}!important;color:${text}!important}
html body ${selector} > summary[data-folio-title] > span:first-child{display:none!important}

html body [data-activity-message-uuids] > div{padding-inline-start:4px!important}
html body [data-activity-message-uuids] [data-element-id="chat-avatar-container"],html body details[data-folio-nested] > summary{display:none!important}
html body details[data-folio-nested]{margin:0!important}
html body ${statusSel}{font:400 15px/25px ${stack}!important;color:${muted}!important;display:inline-flex!important;align-items:center;gap:6px!important;background:transparent!important;height:auto!important;min-height:38px}
html body ${statusSel}[data-folio-title] > span:first-child{display:none!important}
html body ${statusSel}[data-folio-title]::before{content:"✦";color:${accent}}
html body ${statusSel}[data-folio-title]::after{content:attr(data-folio-title);order:1;font-variant-numeric:lining-nums}
html body ${statusSel}[data-folio-title] > svg{order:2}
@media(prefers-reduced-motion:no-preference){html body ${statusSel}[data-folio-busy="true"]::before{animation:folioPulse 2s ease-in-out infinite}}
html body ${selector} :is(h1,h2,h3,h4,h5,h6,strong,b){font:700 15px/25px ${stack}!important;color:${muted}!important}
html body ${selector} :is(div,p,li,blockquote,h1,h2,h3,h4,h5,h6){border-inline-start:0!important;padding-inline-start:0!important}
html body [data-element-id="chat-space-end-part"] :is(div,form):has([data-element-id="chat-input-textbox"]):not(:has([data-element-id="model-picker-menu-button"])){background-color:${input}!important;border-color:${rule}!important;--tw-ring-color:${rule}!important}
html body [data-element-id="chat-space-end-part"] [data-element-id="chat-input-textbox"]{background:${input}!important;color:${text}!important;-webkit-text-fill-color:${text}!important}
`;
 thinking(!s.off);
 try{localStorage.setItem(key,JSON.stringify(read()))}catch{}
 }
 root.addEventListener('input',e=>{if(controls.includes(e.target))apply()});$('reset').onclick=()=>{set(initial);apply()};mode.addEventListener('change',apply);apply();restorePack();
}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start,{once:true});
})();
