// TypingMind Reader 0.3 — privacy mobile edition
(() => {
'use strict';
const key='tm-reader-private-v1';
function start(){
 if(document.getElementById(key))return;
 const host=document.createElement('div'),css=document.createElement('style');
 host.id=key; document.body.append(host);document.head.append(css);
 const root=host.attachShadow({mode:'open'});
 const themes={moss:'FAF7F2 EFEEE6 DFE8DB FFFCF8 393E36 74896C',apricot:'FCF8F0 F5EBDD F3DFCC FFFCF8 493B30 C18560',ember:'262725 20211F 3B443A 30312E F5F0EB 9BAA90'};
 const mode=matchMedia('(prefers-color-scheme: dark)');
 root.innerHTML=`<style>
 :host{all:initial;font:16px -apple-system,sans-serif}
 *{box-sizing:border-box}button,select,dialog{font:inherit;background:var(--paper);color:var(--text);border:1px solid var(--edge);border-radius:14px;padding:10px}
 button,select{min-height:44px}#tab{position:fixed;right:env(safe-area-inset-right,0px);top:39%;z-index:2147483600;border-radius:18px 0 0 18px;box-shadow:0 2px 12px #0001}
 dialog{position:fixed;inset:auto 0 0;margin:0 auto;width:min(100%,470px);max-width:100%;max-height:86dvh;overflow:auto;padding:18px 20px calc(20px + env(safe-area-inset-bottom));border-radius:24px 24px 0 0}
 dialog::backdrop{background:#18130e50}
 label,header,footer{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 0}
 input{accent-color:var(--edge);width:50%;min-height:35px}input[type=checkbox]{width:23px}p{font-family:var(--face);padding:12px;background:var(--bubble);border-radius:14px;margin:14px 0}small{display:block;line-height:1.5}
 </style><button id="tab" aria-label="阅读设置">Aa</button><dialog aria-label="阅读设置"><header><b>阅读设置</b><button id="done">完成</button></header>
 <label>主题<select id="theme"><option value="moss">青苔</option><option value="apricot" selected>杏陶</option><option value="ember">余烬</option><option value="auto">跟随系统 · 杏陶 / 余烬</option></select></label>
 <label>字体<select id="face"><option value="book">经典书籍</option><option value="print">复古铅印</option></select></label>
 <p>窗外还下着雨，晚安。<br>Good night, sweet dreams.</p>
 <label>字号 <output></output><input id="size" type="range" min="16" max="25" value="18"></label>
 <label>行距 <output></output><input id="leading" type="range" min="26" max="48" value="33"></label>
 <label>浓度 <output></output><input id="stroke" type="range" min="0" max="0.4" step="0.02" value="0.2"></label>
 <label>书籍式头像<input type="checkbox" id="ornaments" checked></label><small id="status" role="status">正在检查本地素材…</small><footer><button id="choose">导入本地素材包</button><button id="erase">移除素材</button></footer><input type="file" hidden id="asset"><small>素材仅保存在这台设备。若清除网站数据，请重新导入。</small>
 <footer><button id="reset">重置</button><label>恢复原界面<input type="checkbox" id="off"></label></footer></dialog>`;
 const $=id=>root.getElementById(id),panel=root.querySelector('dialog'),controls=[...root.querySelectorAll('select,input:not([type=file])')];
 $('tab').onclick=()=>panel.showModal();$('done').onclick=()=>panel.close();
 function read(){return Object.fromEntries(controls.map(e=>[e.id,e.type==='checkbox'?e.checked:e.value]))}
 const initial=read();
 function set(obj){for(const e of controls){const v=obj[e.id];if(typeof v==='boolean'&&e.type==='checkbox')e.checked=v;
 else if(typeof v==='string'&&(e.type==='range'||[...e.options||[]].some(o=>o.value===v)))e.value=v}}
 try{set(JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
 const block='[data-element-id="response-block"][data-message-role="assistant"]';
 const avatar='[data-element-id="message-assistant-avatar-button"]';
 const icons={},fonts=[],sizes=[121372,194992,24444088,1206,26638,19050,4372,4452,171],expected='0dec33abba46b82233c47180fb8be6008667aad32228b2c7c3c6e1d072137ec3';
 let revision=0,pending=false;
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
  for(const k of Object.keys(icons)){delete icons[k]}
  revision++;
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
  ['Claude','ChatGPT','Gemini'].forEach((k,i)=>{icons[k]='data:image/'+(i===1?'webp':'png')+';base64,'+btoa(String.fromCharCode(...parts[i+3]))});
  status('本地素材已启用 · 3 款字体和 3 个图标');apply();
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
  else status('请选择 Folio-Assets.folio。导入前使用系统字体和四角星。');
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

 function update(row){
  const button=row.querySelector(avatar);
  if(!button)return;
  const img=button.querySelector('img'),src=img?.getAttribute('src')||'';
  const custom=row.matches('[data-agent-id],[data-character-id]')||button.querySelector('[data-character-id],[data-agent-id]')||/^(blob:|data:)|avatars?\/|characters?\//i.test(src);
  const label=row.getAttribute('data-model-name')||row.getAttribute('data-model')||button.getAttribute('data-model-name')||img?.alt||'';
  let hint=src;try{hint=decodeURIComponent(src)}catch{}
  const known=/\/assets\/(models|plugins|landing-page)\/|\/models\/|\/model-icons\//i.test(hint);
  let header=button.querySelector(':scope > .folio-sign');
  if(custom||(!known&&src&&!label&&!/claude|openai|chatgpt|gemini|anthropic/i.test(hint))){
    header?.remove();row.removeAttribute('data-folio');return;
  }
  const key=label+' '+hint;
  const brand=/claude|anthropic/i.test(key)?'Claude':/chatgpt|openai|\bgpt[- ]?\d/i.test(key)?'ChatGPT':/gemini/i.test(key)?'Gemini':'';
  const family=brand||key.match(/deepseek|mistral|qwen|grok|llama|perplexity/i)?.[0]||'Assistant';
  const title=label.length<=60&&label&&!/^(avatar|logo|model|assistant|ai|anthropic|openai|google|image)$/i.test(label)?label:family;
  const id=revision+'|'+brand+'|'+title;
  row.dataset.folio='on';
  if(header?.dataset.key===id)return;
  header?.remove();
  header=document.createElement('span');header.className='folio-sign';header.dataset.key=id;
  const mark=document.createElement('span');mark.textContent='✦';mark.setAttribute('aria-hidden','true');
  if(brand && icons[brand]){
   const icon=new Image();icon.alt='';icon.referrerPolicy='no-referrer';icon.width=20;icon.height=20;
   icon.onload=()=>mark.replaceChildren(icon);icon.src=icons[brand];
  }
  header.append(mark,document.createTextNode(title));button.append(header);
 }
 const observer=new MutationObserver(records=>{
  const rows=new Set();
  for(const m of records){
   if(m.target.closest?.('.folio-sign'))continue;
   const parent=m.target.closest?.(block);
   if(parent&&!m.target.closest?.('[data-element-id="ai-response"]'))rows.add(parent);
   for(const node of m.addedNodes)if(node.nodeType===1){
    if(node.matches(block))rows.add(node);
    node.querySelectorAll(block).forEach(r=>rows.add(r));
   }
  }
  rows.forEach(update);
 });
 function scan(enabled){
  observer.disconnect();
  if(!enabled){
   document.querySelectorAll('.folio-sign').forEach(e=>e.remove());
   document.querySelectorAll('[data-folio]').forEach(e=>e.removeAttribute('data-folio'));return;
  }
  document.querySelectorAll(block).forEach(update);
  observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src','alt','data-model','data-model-name','data-agent-id','data-character-id']});
 }
 function apply(){
 const s=read(),name=s.theme==='auto'?(mode.matches?'ember':'apricot'):s.theme;
 const [bg,side,bubble,input,text,accent]=themes[name].split(' ').map(v=>'#'+v);
 const print=s.face==='print',latin=print?'IM Fell English':'Sorts Mill Goudy';
 const face='"'+latin+'",Georgia,"Hiragino Mincho ProN","AppleMyungjo",'+(print?'"Huiwen-mincho",':'')+'"Songti SC",serif';
 const stack=face.replace('"Hiragino Mincho ProN","AppleMyungjo",','').replace('serif','"Hiragino Mincho ProN","AppleMyungjo",serif');
 for(const [k,v] of Object.entries({paper:bg,text,edge:accent,bubble,face:stack}))host.style.setProperty('--'+k,v);
 const leading=Math.max(+s.leading,+s.size+6);$('leading').value=leading;
 for(const e of root.querySelectorAll('input[type=range]'))e.previousElementSibling.textContent=e.value+' px';
 const type='font-family:'+stack+'!important;font-size:'+s.size+'px!important;line-height:'+leading+'px!important;-webkit-text-stroke:'+s.stroke+'px currentColor!important;color:'+text+'!important';
 root.querySelector('p').style.cssText=type;
 const el=id=>'[data-element-id="'+id+'"]',msg=':is('+el('ai-response')+','+el('user-message')+')';
 css.textContent=s.off?'':`
 [data-folio="on"],[data-message-role="user"]:has([data-element-id="message-user-avatar-button"]){padding-inline-start:8px!important}
 [data-element-id="message-user-avatar-button"]{display:none!important}
 [data-folio="on"] > [data-element-id="chat-avatar-container"]{position:static!important;margin:0 0 6px!important;width:fit-content!important;max-width:78%}
 [data-folio="on"] ${avatar}{display:flex!important;width:auto!important;font-size:0!important;height:auto!important;min-height:36px;align-items:center;background:none!important;border:none!important;text-align:start}
 [data-folio="on"] ${avatar} > :not(.folio-sign){display:none!important}
 .folio-sign{display:flex;align-items:center;gap:9px;font:19px/1.3 "Sorts Mill Goudy",Georgia,serif;font-variant-numeric:lining-nums;font-feature-settings:"lnum" 1;color:${accent};overflow-wrap:anywhere}
 .folio-sign > span{display:grid;place-items:center;flex:none;width:20px;height:20px;line-height:20px}
 .folio-sign img{width:20px!important;height:20px!important;object-fit:contain;border-radius:0!important}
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
 ${el('send-button')}{background-color:${accent}!important;color:${bg}!important}`;
 scan(!s.off && $('ornaments').checked);
 try{localStorage.setItem(key,JSON.stringify(read()))}catch{}
 }
 root.addEventListener('input',e=>{if(controls.includes(e.target))apply()});$('reset').onclick=()=>{set(initial);apply()};mode.addEventListener('change',apply);apply();restorePack();
}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start,{once:true});
})();
