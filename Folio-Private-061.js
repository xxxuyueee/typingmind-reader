// TypingMind Reader 0.6.1 — privacy mobile edition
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
 :host{all:initial;font:16px var(--face,serif)} :host,button,label,select,output,p{font-variant-numeric:lining-nums;font-feature-settings:"lnum" 1}
 dialog,dialog :is(button,label,select,output,p,small,b,input){-webkit-text-stroke:var(--folio-weight) currentColor!important}#liveSample{margin:4px 0 12px;overflow-wrap:anywhere}#stroke{touch-action:pan-y}
 *{box-sizing:border-box}button,select,dialog{font:inherit;background:var(--paper);color:var(--text);border:1px solid var(--edge);border-radius:14px;padding:10px}
 button,select{min-height:44px}
 dialog{position:fixed;inset:auto 0 0;margin:0 auto;width:min(100%,470px);max-width:100%;max-height:86dvh;overflow:auto;padding:18px 20px calc(20px + env(safe-area-inset-bottom));border-radius:24px 24px 0 0}
 dialog::backdrop{background:#18130e50}
 label,header,footer{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 0}
 output{min-width:54px}input{accent-color:var(--edge);width:50%;min-height:35px}input[type=checkbox]{width:23px}p{font-family:var(--face);padding:12px;background:var(--bubble);border-radius:14px;margin:14px 0}small{display:block;line-height:1.5}
 </style><dialog aria-label="阅读设置"><header><b>阅读设置 · 0.6.1</b><button id="done">完成</button></header>
 <label>主题<select id="theme"><option value="moss">青苔</option><option value="apricot" selected>杏陶</option><option value="ember">余烬</option></select></label>
 <label>显示模式<select id="scheme"><option value="light">浅色</option><option value="dark">深色</option><option value="auto">跟随系统</option><option value="classic">日杏陶 · 夜余烬</option></select></label>
 <label>字体<select id="face"><option value="book">经典书籍</option><option value="print">复古铅印</option></select></label>
 <label>聊天头像<select id="avatarMode"><option value="auto">自动识别</option><option value="claude">全部 · Claude</option><option value="gpt">全部 · ChatGPT</option><option value="gemini">全部 · Gemini</option></select></label><small id="fontNote"></small><footer><button id="cnChoose">导入中文字体</button><button id="cnClear">恢复系统字体</button></footer><small>TTF、OTF 或 TTC · 最大 128 MiB · 仅保存在本机</small><input id="cnFile" type="file" hidden>
 <label>夜间文字对比度 <output></output><input type="range" id="contrast" min="0" max="100" value="68"></label>
 <label>目录与用户消息 Markdown<input type="checkbox" id="inlineMD" checked></label>
 <details id="iconCenter"><summary>Icons · 图标管理</summary><small>输入或选择名称，换图后自动保存在本机。支持 1 MB 内的 PNG 和静态 SVG。</small>
 <label>图标颜色<select id="ink"><option value="accent">主题重点色</option><option value="text">正文色</option></select></label>
 <label>工具图标 <output></output><input id="iconSize" type="range" min="16" max="28" value="22"></label>
 <label>名称<input id="targetName" list="choices" placeholder="工具或模型名称" maxlength="100"></label><datalist id="choices"></datalist>
 <label><span id="symbolPreview" style="width:32px;height:32px;background:var(--bubble) center/contain no-repeat;border-radius:6px"></span><select id="symbol"><option value="auto">跟随默认</option><option value="uploaded" disabled>已上传</option><option value="brain">分割圆</option><option value="fridge">小冰箱</option><option value="rings">圆环</option><option value="square">方块</option><option value="circle">圆圈</option><option value="book">书页</option><option value="file">文件</option><option value="box">工具箱</option><option value="list">清单</option><option value="chart">图表</option><option value="calc">计算器</option><option value="image">图片</option><option value="web">网络</option><option value="heart">爱心</option></select></label>
 <small id="iconMessage"></small><input hidden id="symbolFile" type="file" accept="image/png,image/svg+xml"><footer><button id="uploadSymbol">上传或替换</button><button id="restoreSymbol">恢复此项</button></footer><button id="clearSymbols">清除自定义图标</button>
 <small>以下为默认图标，单独设置的图标优先。</small><label>Ombre Brain<select id="brainIcon"><option value="auto">默认</option><option value="brain">分割圆</option><option value="fridge">小冰箱</option><option value="rings">圆环</option><option value="square">小方块</option></select></label>
 <label>小冰箱<select id="fridgeIcon"><option value="auto">默认</option><option value="brain">分割圆</option><option value="fridge">小冰箱</option><option value="rings">圆环</option><option value="square">小方块</option></select></label>
 <label>其他 MCP<select id="ringsIcon"><option value="auto">默认</option><option value="brain">分割圆</option><option value="fridge">小冰箱</option><option value="rings">圆环</option><option value="square">小方块</option></select></label>
 </details><label>聊天正文 <output></output><input id="size" type="range" min="12" max="26" step="0.5" value="18"></label>
 <label>思考正文 <output></output><input id="think" type="range" min="12" max="26" step="0.5" value="17"></label>
 <label>思考标题 <output></output><input id="statusSize" type="range" min="12" max="26" step="0.5" value="16"></label>
 <label>目录标题 <output></output><input id="dir" type="range" min="12" max="26" step="0.5" value="16"></label>
 <label>目录摘要 <output></output><input id="snippet" type="range" min="12" max="26" step="0.5" value="14"></label>
 <label>界面与插件 <output></output><input id="ui" type="range" min="12" max="26" step="0.5" value="16"></label>
 <label>行距 <output></output><input id="leading" type="range" min="26" max="48" value="33"></label>
 <label>全局加粗 <output></output><input id="stroke" type="range" min="0" max="1" step="0.02" value="0.2"></label>
 <p lang="zh-Hans" id="liveSample">窗外还下着雨，晚安。<br>Good night · 19:35 · A-Z</p>
 <footer><button id="icons">导入聊天图标</button><small id="iconStatus">导入后显示主题色头像</small></footer><input type="file" hidden id="iconFile"><div id="marks" style="display:flex;gap:10px;align-items:center;margin-bottom:10px"></div><small id="status" role="status">正在检查本地素材…</small><footer><button id="choose">导入字体包</button><button id="erase">移除字体包</button></footer><input type="file" multiple hidden id="asset"><small>选 Folio-English.folio、原完整包或同时选中 4 个分包。中文字体和图标单独保存。</small>
 <footer><button id="reset">重置</button><label>恢复原界面<input type="checkbox" id="off"></label></footer></dialog>`;
 const $=id=>root.getElementById(id),panel=root.querySelector('dialog'),controls=[...root.querySelectorAll('select:not(#symbol),input:not([type=file],#targetName)')];
  const entry=document.createElement('button');
 entry.type='button';entry.id='folio-appearance';entry.textContent='Folio · 阅读与字体　›';
 const openPanel=()=>{if(!panel.open)panel.showModal()};
 entry.onclick=openPanel;
 entry.style.cssText='display:block;width:100%;min-height:44px;margin:8px 0;padding:10px 12px;border:1px solid currentColor;border-radius:12px;text-align:start;font:400 16px serif;cursor:pointer';
 const skip='[data-element-id="chat-space-background"],[data-message-role],.prose,[contenteditable],textarea,pre,code,[data-element-id="side-bar-background"],[data-element-id="workspace-bar"]';
 function mount(){
  if(!bound?.isConnected&&!$('off').checked)keepReading(true);
  const scopes=document.querySelectorAll('[data-element-id="main-content-area"],[role=dialog],main,[data-element-id="settings-container"]');
  for(const area of scopes){
   if(area.closest(skip))continue;
   const labels=[...area.querySelectorAll('label,span,div,p,h2,h3,button,summary,dt')].filter(e=>e!==entry&&!e.closest(skip)&&e.childElementCount<5);
   const find=re=>labels.find(e=>Array.from(e.childNodes).some(n=>n.nodeType===3&&re.test(n.nodeValue.trim()))&&e.getClientRects().length);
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
 const conversation='[data-element-id="chat-space-middle-part"],.dynamic-chat-content-container,[data-element-id="response-block"],[data-activity-message-uuids],[data-message-role]';
 function conversationOnly(m){
  const el=m.target.nodeType===1?m.target:m.target.parentElement;
  if(el?.closest(conversation)&&!el.closest('[role=dialog],[role=menu],[data-folio-detail]'))return true;
  return m.type==='childList'&&[...m.addedNodes,...m.removedNodes].every(n=>n.nodeType===1&&n.matches(conversation+',.folio-local-mark'));
 }
 const navWatch=new MutationObserver(changes=>{
  if(changes.some(m=>!conversationOnly(m)&&!m.target.closest?.(skip)&&m.target!==entry))schedule();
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
  if(saved.typeRevision!==2)saved.stroke='0.2';
  set(saved);
 }catch{}
 $('theme').addEventListener('input',()=>{if($('scheme').value==='classic')$('scheme').value='auto'});
 const fonts=[],sizes=[121372,194992,24444088,1206,26638,19050,4372,4452,171],expected='0dec33abba46b82233c47180fb8be6008667aad32228b2c7c3c6e1d072137ec3';
 let pending=false;
 const status=msg=>{$('status').textContent=msg};
 const total=sizes.reduce((a,b)=>a+b,0);
 function storePack(op,bytes,slot='pack'){
  return new Promise((resolve,reject)=>{
   const req=indexedDB.open('FolioPrivateAssets-v1',1);
   req.onupgradeneeded=()=>req.result.createObjectStore('assets');
   req.onerror=()=>reject(req.error);
   req.onsuccess=()=>{
    const db=req.result,tx=db.transaction('assets',op==='read'?'readonly':'readwrite'),s=tx.objectStore('assets');
    const result=op==='read'?s.get(slot):op==='save'?s.put(bytes,slot):s.delete(slot);
    tx.oncomplete=()=>{db.close();resolve(result.result)};
    tx.onabort=()=>{db.close();reject(tx.error)};
   };
  });
 }
 function clearAssets(){
  for(const font of fonts)document.fonts.delete(font);
  for(const f of [...document.fonts])if(f.family==='FolioFigures')document.fonts.delete(f);
  fonts.length=0;

 }
 const englishSize=325271;
 async function english(bytes,save){
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
  if(hash!=='f6cc977d4fc282e98a6b881c07963bd3bc5691c7be23b8c77aa0a3623a80fb2c')throw Error('digest');
  const part=new Uint8Array(bytes,0,sizes[0]);
  const loaded=await Promise.all([new FontFace('Sorts Mill Goudy',part).load(),new FontFace('IM Fell English',new Uint8Array(bytes,sizes[0],sizes[1])).load()]);
  const digits=await new FontFace('FolioFigures',part,{unicodeRange:'U+0030-0039'}).load();
  if(save)await storePack('save',bytes);
  clearAssets();document.fonts.add(digits);
  for(const f of loaded){document.fonts.add(f);fonts.push(f)}
  status('本地英文字体已启用');apply();
 }
 async function activate(bytes,save){
  if(bytes.byteLength===englishSize)return english(bytes,save);
  if(bytes.byteLength!==total)throw Error('size');
  const digest=await crypto.subtle.digest('SHA-256',bytes);
  if(Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')!==expected)throw Error('digest');
  let pos=0;
  const parts=sizes.map(n=>{const part=new Uint8Array(bytes,pos,n);pos+=n;return part});
  const digits=await new FontFace('FolioFigures',parts[0],{unicodeRange:'U+0030-0039'}).load();
  const loaded=await Promise.all(['Sorts Mill Goudy','IM Fell English','Huiwen-mincho'].map((name,i)=>new FontFace(name,parts[i],i===2?{unicodeRange:"U+2E80-303F,U+3400-9FFF,U+F900-FAFF,U+FF01-FF60"}:{}).load()));
  if(save)await storePack('save',bytes);
  clearAssets();document.fonts.add(digits);
  for(const font of loaded){document.fonts.add(font);fonts.push(font)}
  status('本地素材已启用 · 3 款字体');await useIcons(new Uint8Array(bytes,24760452,46894),true);
 }
 async function task(fn){
  if(pending)return;
  pending=true;$('choose').disabled=$('erase').disabled=true;
  try{await fn()}catch(e){status(['size','digest'].includes(e.message)?'请选择英文包、完整包或 4 个不同分包。':'未完成，请检查可用空间及网站存储权限，再试一次。')}
  finally{pending=false;$('choose').disabled=$('erase').disabled=false}
 }
 function restorePack(){return task(async()=>{
  const bytes=await storePack('read');if(!bytes){status('英文使用系统字体，可导入本地字体包');return}
  await activate(bytes,false);
  
 })}
 $('choose').onclick=()=>$('asset').click();
 $('asset').onchange=()=>task(async()=>{
  const files=Array.from($('asset').files);$('asset').value='';
  if(!files.length)return;
  if(files.length===1&&files[0].size===englishSize)return english(await files[0].arrayBuffer(),true);
  if(files.reduce((sum,f)=>sum+f.size,0)!==total)throw Error('size');
  status('正在校验复古素材…');
  if(files.length===1)return activate(await files[0].arrayBuffer(),true);
  if(files.length!==4)throw Error('size');
  const hashes=["659f8de09579e1834e12f2166bb13b796126561411183a3a30889e942bdac64d","3a0ee6d359f3d0a5963ec89be7272113ea817c76ecbe71aa835780f0a8962664","4e441360bbe38817dd0e4eac348e5c6b4c465eb6b9eb0f40263036ea5c846dfa","5a29a012ab8d0d10c31b6d5141dadea725882388aac9bffb12a86ed8670f79e1"],joined=new Uint8Array(total),seen=new Set();
  for(const file of files){
   const data=await file.arrayBuffer(),digest=await crypto.subtle.digest('SHA-256',data);
   const index=hashes.indexOf(Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join(''));
   if(index<0||seen.has(index))throw Error('digest');
   seen.add(index);joined.set(new Uint8Array(data),index*6300000);
  }
  await activate(joined.buffer,true);
 });
 $('erase').onclick=()=>task(async()=>{
  await storePack('erase');clearAssets();status('英文使用系统字体');apply();
 });

 const phrases=[['Pondering','Pondered'],['Gathering my thoughts','Gathered my thoughts'],['Chewing on this','Chewed on this']];
 const selector='details[data-element-id="thinking-block"]';
 const picks=new WeakMap(),ids=new Map();
 let last=-1,active=false;
 const statusSel='[data-element-id="assistant-activity-status"]', groupSel='[data-activity-message-uuids]';
 const controlsSel=selector+','+statusSel;
 function outerFor(box){
  const row=box.closest('[data-element-id="response-block"]');
  const key=row?.dataset.elementKey;
  let n=box;
  const boundary='[data-element-id="user-message"],[data-message-role=user],'+selector;
  for(let depth=0;n&&n!==document.body&&depth<8;depth++,n=n.parentElement){
   let prev=n.previousElementSibling;
   for(let count=0;prev&&count<6;count++,prev=prev.previousElementSibling){
    if(prev.matches(boundary)||prev.querySelector(boundary))return null;
    const status=prev.matches(statusSel)?prev:prev.querySelector(statusSel);
    if(status){
     const keys=status.closest(groupSel)?.dataset.activityMessageUuids?.trim().split(/\s+/);
     if(key&&keys?.[0]&&!keys.includes(key))return null;
     return status;
    }
    if(prev.matches('[data-element-id="response-block"]')&&prev.dataset.elementKey!==key)return null;
   }
  }
  return null;
 }
 function unnest(box){
  if(box.hasAttribute('data-folio-nested')){
   if(box.dataset.folioNested==='closed')box.open=false;
   delete box.dataset.folioNested;delete box.dataset.folioClosed;
  }
 }
 function labelThinking(box){
  const outer=box.matches(statusSel);
  const summary=outer?box:box.querySelector(':scope > summary'),label=summary?.firstElementChild;
  if(!label)return;
  const raw=(label.textContent||'').trim();
  if(outer&&!/^(Thinking(?:…|\.{3})?|Thought for\s+.+|思考中[.…。]*|已思考\s*.*|思考了\s*.*)$/i.test(raw)){
   delete box.dataset.folioTitle;delete box.dataset.folioBusy;delete box.dataset.folioWord;return;
  }
  if(!outer){
   const parent=outerFor(box);
   if(parent?.dataset.folioTitle){
    if(!box.hasAttribute('data-folio-nested'))box.dataset.folioNested=box.open?'open':'closed';
    box.toggleAttribute('data-folio-closed',parent.getAttribute('aria-expanded')==='false');
    if(!box.open)box.open=true;return;
   }
   unnest(box);
  }
  const id=outer?box.closest(groupSel)?.getAttribute('data-activity-message-uuids')?.trim().split(/\s+/)[0]:box.closest('[data-element-id="response-block"]')?.getAttribute('data-element-key');
  let pick=picks.get(box)??(id?ids.get(id):undefined);
  if(pick===undefined){pick=(last+1+Math.floor(Math.random()*(last===-1?3:2)))%3;last=pick}
  picks.set(box,pick);
  if(id){if(ids.size>=500)ids.delete(ids.keys().next().value);ids.set(id,pick)}
  const time=raw.match(/(?:\d+\s*m\s*)?<?\s*\d+(?:[.,]\d+)?\s*(?:seconds?|s|秒)/i)?.[0].trim().replace(/\s*(seconds?|秒)$/i,'s');
  const done=outer?(box.getAttribute('aria-busy')==='false'||!!time):!!time||/^Thought for|^已思考/i.test(raw)||!!box.nextElementSibling?.matches('p,ul,ol,h1,h2,h3,pre,blockquote,table');
  const title=phrases[pick][done?1:0]+(done?(time?' · '+time:''):'…');
  if(summary.dataset.folioTitle!==title)summary.dataset.folioTitle=title;
  if(summary.dataset.folioBusy!==String(!done))summary.dataset.folioBusy=String(!done);
  if(summary.dataset.folioWord!==phrases[pick][0])summary.dataset.folioWord=phrases[pick][0];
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
   if(m.attributeName==='open'&&node?.matches(selector))return true;
   if(m.type!=='childList')return false;
   if(m.previousSibling?.matches?.(selector))return true;
   return [...m.addedNodes,...m.removedNodes].some(n=>n.nodeType===1&&(n.matches(controlsSel)||n.querySelector(controlsSel)));
  }))tick=requestAnimationFrame(()=>{tick=0;if(active)refresh()});
 });
 function thinking(on){
  if(active===on)return;active=on;
  if(on){refresh();watcher.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-busy','aria-expanded','open']})}
  else{watcher.disconnect();document.querySelectorAll('[data-folio-nested]').forEach(unnest);document.querySelectorAll('[data-folio-title]').forEach(e=>{delete e.dataset.folioTitle;delete e.dataset.folioBusy;delete e.dataset.folioWord})}
 }
 const iconKey='folio-local-icons-1';
 const iconStatus=$('iconStatus');
 let art=[];
 async function silhouette(src,i){
  const img=new Image();img.src=src;await img.decode();
  const c=document.createElement('canvas');c.width=c.height=128;
  const ctx=c.getContext('2d'),scale=128/Math.max(img.width,img.height);
  const w=scale*img.width,h=scale*img.height;
  ctx.drawImage(img,(128-w)/2,(128-h)/2,w,h);
  if(i===1){
   const pixels=ctx.getImageData(0,0,128,128),d=pixels.data;
   for(let n=0;n<d.length;n+=4)d[n+3]*=Math.min(1,Math.max(0,(d[n]-23)/222));
   ctx.putImageData(pixels,0,0);
  }
  return c.toDataURL();
 }
 function mono(url,color){
  const glyph=document.createElement('span');
  glyph.style.cssText='display:block!important;width:22px!important;height:22px!important;background:'+color+'!important;-webkit-mask:url("'+url+'") center/contain no-repeat!important;mask:url("'+url+'") center/contain no-repeat!important';
  return glyph;
 }
 async function useIcons(bytes,save){
  if(bytes.byteLength!==46894)throw Error('size');
  const digest=await crypto.subtle.digest('SHA-256',bytes);
  if(Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')!=='43610493e2f4482546d604510484e6d822f9c58ada2be0cc2d5d2612a22200a4')throw Error('digest');
  const encode=u=>btoa(String.fromCharCode(...u));
  const sources=[0,1206,27844].map((start,i)=>'data:image/'+(i===1?'webp':'png')+';base64,'+encode(bytes.subarray(start,[1206,27844,46894][i])));
  art=await Promise.all(sources.map(silhouette));
  $('marks').replaceChildren(...art.map(url=>mono(url,'var(--edge)')));
  iconStatus.textContent='图标包已校验';apply();
  if(save)try{localStorage.setItem(iconKey,encode(bytes))}catch{iconStatus.textContent='图标已启用，设备空间不足，重启后需重新导入'}
 }
 $('icons').onclick=()=>$('iconFile').click();
 $('iconFile').onchange=async()=>{
  const file=$('iconFile').files[0];$('iconFile').value='';
  if(!file)return;
  try{if(file.size!==46894)throw Error();await useIcons(new Uint8Array(await file.arrayBuffer()),true)}
  catch{iconStatus.textContent='请选择 Folio-Icons.folio 原文件'}
 };
 async function restoreIcons(){
  try{const v=localStorage.getItem(iconKey);if(v)await useIcons(Uint8Array.from(atob(v),c=>c.charCodeAt(0)),false)}catch{}
 }
 const aiRow='[data-element-id="response-block"]:is([data-message-role="assistant"],:not([data-message-role]):has([data-element-id="ai-response"]))';
 const chatAvatar='[data-element-id="message-assistant-avatar-button"]';
 function iconFor(scope){
  const btn=scope?.matches(pickerBtn)?scope:scope?.matches(sideRow)?sideSource(scope):(scope?.querySelector(chatAvatar)||scope?.querySelector('[data-element-id="chat-avatar-container"], [data-element-id*="model-avatar"]')),img=btn?.matches('img')?btn:btn?.querySelector('img');
  const model=[scope?.dataset.modelName,scope?.dataset.model,btn?.dataset.modelName,btn?.title,btn?.getAttribute('aria-label'),scope?.querySelector('[data-model-name]')?.dataset.modelName,img?.alt].filter(Boolean).join(' ');
  const src=img?.getAttribute('src')||'';
  if(btn&&(scope.matches('[data-agent-id],[data-character-id]')||/avatars?\/|characters?\//i.test(src)))return 'personal';
  const match=v=>/claude|anthropic/i.test(v)?'claude':/gemini/i.test(v)?'gemini':/chatgpt|openai|\bgpt[- .]?\d|\bo[134]\b/i.test(v)?'gpt':'';
  const svg=btn?.querySelector('svg'),view=svg?.getAttribute('viewBox'),d=svg?.querySelector('path')?.getAttribute('d')||'';
  if(view==='0 0 46 32'&&d.startsWith('M32.73'))return 'claude';
  if(view==='0 0 41 41'&&d.startsWith('M37.5324'))return 'gpt';
  const classes=btn?.firstElementChild?.getAttribute('class')||'';
  if(svg&&classes.includes('#c49d7f'))return 'claude';
  if(match(model)||match(src))return match(model)||match(src);
  if(svg&&/#(0d0d0d|5bc083)/i.test(classes))return 'gpt';
  return match(model)||match(src)||(/^(blob:|data:)/i.test(src)?'personal':'star');
 }
 const sideRow='[data-element-id="selected-chat-item"],[data-element-id="custom-chat-item"]';
 const loose='[data-element-id="ai-response"]:not([data-element-id="response-block"] [data-element-id="ai-response"])';
 const targets=aiRow+','+sideRow+','+loose+','+groupSel;
 function sideSource(row){
  return row.querySelector(':scope > .flex-shrink-0:not(.folio-local-mark):has(img,svg),:scope > [data-element-id="chat-avatar-container"],:scope > img:not(.folio-local-mark)');
 }
 function markFor(row,icon,side){
  const old=row.querySelector(':scope > .folio-local-mark');
  const field=side?'folioSide':'readerIcon';
  if(!icon){delete row.dataset[field];old?.remove();return}
  if(row.dataset[field]!==icon)row.dataset[field]=icon;
  if(icon==='none'||(icon==='personal'&&row.querySelector(chatAvatar+' img'))){old?.remove();return}
  const url=chosenArt()[['claude','gpt','gemini'].indexOf(icon)];
  if(!url){old?.remove();if(side)delete row.dataset[field];return}
  const markKey=icon+'-image'+artRevision;
  if(old?.dataset.key===markKey)return;
  old?.remove();
  const mark=document.createElement('span');mark.className='folio-local-mark';mark.dataset.key=markKey;
  mark.setAttribute('aria-hidden','true');
  mark.style.cssText='display:grid!important;place-items:center!important;flex:0 0 24px!important;width:24px!important;height:24px!important;pointer-events:none!important;visibility:visible!important;opacity:1!important;line-height:24px!important;font-size:21px!important;'+(side?'order:-1!important;':'position:absolute!important;left:0!important;top:var(--folio-icon-top,12px)!important;z-index:3!important');
  row.append(mark);
  if(url)mark.replaceChildren(mono(url,'var(--folio-tint)'));
 }
 function decorate(row){
  if(!row?.isConnected||!row.matches(targets))return;
  const side=row.matches(sideRow),forced=$('avatarMode').value;
  if(side){
   const src=sideSource(row);
   if(row.querySelector('[data-element-id="chat-item-select-panel"],input[type=checkbox]'))return markFor(row,null,true);
   const icon=iconFor(row);
   if(icon==='personal'||(src&&icon==='star'&&src.querySelector('img')&&!/models\/|plugins\//.test(src.querySelector('img').getAttribute('src')||'')))return markFor(row,null,true);
   return markFor(row,icon,true);
  }
  if(row.matches(groupSel)){
   if(!row.querySelector(statusSel))return markFor(row,null,false);
   let kind=iconFor(row);
   if(kind==='star'&&row.nextElementSibling?.matches(aiRow))kind=iconFor(row.nextElementSibling);
   if(kind==='star')kind=iconFor(document.querySelector('[data-element-id="selected-chat-item"]'));
   return markFor(row,forced==='auto'?kind:forced,false)
  }
  const response=row.matches(loose)?row:row.querySelector('[data-element-id="ai-response"]');
  if((!response&&!row.querySelector(chatAvatar))||row.querySelector('[data-element-id="response-select-panel"]'))return markFor(row,null,false);
  let prev=row.previousElementSibling;
  const id=row.getAttribute('data-element-key');
  while(prev?.matches(aiRow)&&id&&prev.getAttribute('data-element-key')===id)prev=prev.previousElementSibling;
  const group=prev?.matches(groupSel)&&(!id||prev.getAttribute('data-activity-message-uuids').split(/\s+/).includes(id))?prev:null;
  let icon=iconFor(row);
  if(icon==='star'&&group)icon=iconFor(group);
  if(icon==='star'){
   const selected=document.querySelector('[data-element-id="selected-chat-item"]');
   if(selected){const kind=iconFor(selected);if(kind!=='personal')icon=kind}
  }
  if(icon!=='personal'&&forced!=='auto')icon=forced;
  if(group&&group.querySelector(':scope > .folio-local-mark'))icon='none';
  markFor(row,icon,false);
 }
 const avatarObserver=new MutationObserver(events=>{
  const rows=new Set();
  for(const e of events){
   if(e.target.closest('.folio-local-mark'))continue;
   if(e.target.closest('[data-element-id="ai-response"]')&&!e.target.matches(loose)&&!e.target.closest(chatAvatar)&&![...e.addedNodes].some(n=>n.nodeType===1&&n.matches(targets)))continue;
   const row=e.target.closest(targets);
   if(row)rows.add(row);
   const group=e.target.closest(groupSel);
   if(e.target.closest(sideRow))document.querySelectorAll('[data-reader-icon=star]').forEach(r=>rows.add(r));
   if(group){let next=group.nextElementSibling;while(next?.matches(aiRow)){rows.add(next);next=next.nextElementSibling}}
   for(const n of e.addedNodes)if(n.nodeType===1){
    if(n.matches(targets))rows.add(n);
    n.querySelectorAll(targets).forEach(r=>rows.add(r));
   }
  }
  for(const row of [...rows])if(row.previousElementSibling?.matches(groupSel))rows.add(row.previousElementSibling);
  rows.forEach(decorate);
 });
 function paint(on){
  avatarObserver.disconnect();
  if(!on){document.querySelectorAll('.folio-local-mark').forEach(m=>m.remove());document.querySelectorAll('[data-reader-icon],[data-folio-side]').forEach(r=>{delete r.dataset.readerIcon;delete r.dataset.folioSide});return}
  document.querySelectorAll(targets).forEach(decorate);
  avatarObserver.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src','alt','viewBox','d','data-model','data-model-name','data-message-role','data-agent-id','data-character-id','data-element-id']});
 }
 let localCN=null,cnLabel='已导入字体';
 async function loadCN(bytes,save,title='已导入字体'){
  const f=await new FontFace('FolioLocalCN',bytes,{unicodeRange:'U+2E80-303F,U+31C0-31EF,U+3400-9FFF,U+F900-FAFF,U+FE10-FE4F,U+FF01-FF60,U+20000-323AF'}).load();
  if(save){await storePack('save',{bytes,title},'chinese');$('face').value='book'}cnLabel=title;
  if(localCN)document.fonts.delete(localCN);localCN=f;document.fonts.add(f);apply()
 }
 const cnLimit=128*1024*1024;
 let cnChoices=null;
 const picker=document.createElement('select');
 picker.setAttribute('aria-label','选择字体合集中的字款');picker.hidden=true;
 $('cnFile').after(picker);
 function cnBusy(b){$('cnChoose').disabled=$('cnClear').disabled=picker.disabled=b}
 async function cnSlice(file,start,size){
  if(start<0||size<0||start+size>file.size)throw Error('invalid');
  return new DataView(await file.slice(start,start+size).arrayBuffer())
 }
 async function collectionFaces(file){
  const header=await cnSlice(file,0,12);
  if(header.getUint32(0)!==0x74746366)return null;
  const count=header.getUint32(8);
  if(!count||count>128)throw Error('invalid');
  const offsets=await cnSlice(file,12,count*4),faces=[];
  for(let j=0;j<count;j++){
   const offset=offsets.getUint32(j*4),head=await cnSlice(file,offset,12),n=head.getUint16(4);
   if(!n||n>256||![65536,0x4f54544f,0x74727565].includes(head.getUint32(0)))throw Error('invalid');
   const dir=await cnSlice(file,offset+12,n*16),tables=[],tags=new Set();
   let size=12;
   for(let k=0;k<n*16;k+=16){
    const tag=dir.getUint32(k),pos=dir.getUint32(k+8),length=dir.getUint32(k+12);
    if(tag===0x44534947)continue;
    if(tags.has(tag)||pos+length>file.size)throw Error('invalid');
    tags.add(tag);tables.push({tag,pos,length});size+=16+Math.ceil(length/4)*4
   }
   const name=tables.find(t=>t.tag===0x6e616d65);
   if(!name||name.length>2097152||size>cnLimit)throw Error('invalid');
   const data=await cnSlice(file,name.pos,name.length),base=data.getUint16(4),names=[];
   for(let r=6;r<6+12*data.getUint16(2);r+=12){
    const platform=data.getUint16(r),id=data.getUint16(r+6);
    if(![4,6].includes(id))continue;
    const len=data.getUint16(r+8),at=base+data.getUint16(r+10);
    if(!len||len>512||at+len>data.byteLength)continue;
    const value=new TextDecoder(platform===1?'windows-1252':'utf-16be').decode(new Uint8Array(data.buffer,at,len)).trim();
    if(value)names.push({id,value});
   }
   const song=names.some(({value})=>/^(?:st)?songtiscregular$|^宋体简(?:常规体|标准体)$/i.test(value.replace(/[\s_-]/g,'')));
   faces.push({version:head.getUint32(0),tables,size,song,title:song?'宋体-简 · 常规体':(names.find(x=>x.id===6)?.value||names[0]?.value||'字款 '+(j+1))});
  }
  return faces;
 }
 async function singleFace(file,face){
  const out=new ArrayBuffer(face.size),v=new DataView(out),buf=new Uint8Array(out);
  const n=face.tables.length,p=Math.floor(Math.log2(n)),range=16*(2**p);
  v.setUint32(0,face.version);v.setUint16(4,n);v.setUint16(6,range);v.setUint16(8,p);v.setUint16(10,16*n-range);
  let record=12,dst=12+16*n,adjust=0;
  const sum=(a,b)=>{let x=0;for(;a<b;a+=4)x=(x+v.getUint32(a))>>>0;return x};
  for(const {tag,pos,length} of face.tables){
   buf.set(new Uint8Array((await cnSlice(file,pos,length)).buffer),dst);
   if(tag===0x68656164){if(length<54)throw Error('invalid');adjust=dst+8;v.setUint32(adjust,0)}
   v.setUint32(record,tag);v.setUint32(record+4,sum(dst,dst+length));v.setUint32(record+8,dst);v.setUint32(record+12,length);
   dst+=Math.ceil(length/4)*4;record+=16;
  }
  if(!adjust)throw Error('invalid');
  v.setUint32(adjust,0xb1b0afba-sum(0,out.byteLength));
  return out;
 }
 async function importCN(file,chosen){
  cnBusy(true);$('fontNote').textContent='正在本机读取字体…';
  try{
   if(file.size>cnLimit)throw Error('large');
   const faces=chosen?null:await collectionFaces(file);
   let face=chosen||faces?.find(f=>f.song);
   if(!face&&faces){
    if(faces.length===1)face=faces[0];
    else{
     cnChoices={file,faces};picker.replaceChildren(new Option('选择字款…',''),...faces.map((f,i)=>new Option(f.title,String(i))));
     picker.hidden=false;$('fontNote').textContent='请选择要使用的字款';return
    }
   }
   const bytes=face?await singleFace(file,face):await file.arrayBuffer();
   await loadCN(bytes,true,face?.title||'已导入字体');
  }catch(e){$('fontNote').textContent=e.message==='large'?'文件超过 128 MiB':'导入失败，请检查字体文件和本机存储空间。'}
  finally{cnBusy(false)}
 }
 picker.onchange=()=>{if(!cnChoices||picker.value==='')return;const {file,faces}=cnChoices;cnChoices=null;picker.hidden=true;importCN(file,faces[+picker.value])};
 $('cnChoose').onclick=()=>$('cnFile').click();
 $('cnFile').onchange=()=>{const f=$('cnFile').files[0];$('cnFile').value='';if(f){cnChoices=null;picker.hidden=true;importCN(f)}};
 $('cnClear').onclick=async()=>{
  cnBusy(true);cnChoices=null;picker.hidden=true;
  try{await storePack('erase',null,'chinese');if(localCN)document.fonts.delete(localCN);localCN=null;apply()}
  catch{$('fontNote').textContent='恢复失败，请重试'}finally{cnBusy(false)}
 };
 const icons={'web browser':'web','image generation':'image','calculator':'calc','toolbox':'box','todo list':'list','extract web page':'file','deep research':'book','simple calculator':'calc','render chart':'chart','web app builder':'box','gpt image':'image'};
 const scope='[role=dialog],dialog,[role=menu],[role=listbox],[data-radix-popper-content-wrapper],[data-element-id*="plugin-menu"],[data-element-id*="plugins-menu"],[data-element-id*="chat-profile"],[data-element-id*="plugin-panel"],[data-element-id*="plugin-picker"],[data-element-id="main-content-area"],[data-headlessui-portal]';
 function providerStyles(images,tint){
  const known=['svg[viewBox="0 0 46 32"]:only-child path[d^="M32.73"]','svg[viewBox="0 0 41 41"]:only-child path[d^="M37.5324"]','svg[aria-label="Gemini"]:only-child'];
  const ids=['claude','gpt','gemini'];
  return images.map((url,i)=>{
   const id=ids[i];
   if(!url)return '';
   const container=':is(div,span):has(> '+known[i]+')';
   const branded=':is([data-element-id*="model"],[data-element-id*="provider"],[data-folio-detail],[data-element-id="chat-avatar-container"],[data-element-id="message-assistant-avatar-button"]) '+[':is(div,span)[class*="#c49d7f"]',':is(div,span):is([class*="#0d0d0d"],[class*="#5bc083"])',':is(div,span):is([title*="gemini" i],[aria-label*="gemini" i])'][i]+':has(> svg:only-child)';
   const img=':is([data-element-id*="model"],[data-folio-detail],[data-element-id*="provider"],[data-element-id*="chat-item"],[data-element-id*="assistant-avatar"]) img:is('+[[id,'anthropic'],[id,'openai','chatgpt'],[id]][i].map(k=>'[alt*="'+k+'" i],[src*="/'+k+'" i],[src*="-'+k+'" i]').join(',')+')';
   const sel='html body:is(body,#folio-icons):is(body,#folio-art) :is('+container+','+branded+','+img+'):not([data-element-id*="user-avatar"] *,[data-element-id*="agent-avatar"] *,[data-agent-id] *,[data-character-id] *,[data-element-id="user-message"] *,[data-folio-provider] *,[data-folio-mcp] *,[data-folio-glyph],[data-element-id="ai-response"] *,[src*="avatars/"],[src*="characters/"],[src^="blob:"],[src^="data:"],[data-reader-icon] [data-element-id="message-assistant-avatar-button"] *)';
   return sel+'{background:'+tint+'!important;object-position:100vw 100vh!important;mask:url("'+url+'") center/contain no-repeat!important;-webkit-mask:url("'+url+'") center/contain no-repeat!important;padding:0!important;border:none!important;border-radius:0!important;box-shadow:none!important}'+sel+' >svg{opacity:0!important}';
  }).join('');
 }
 const pickerBtn='[data-element-id="model-picker-menu-button"]';
 const endPart=':is([data-element-id="chat-space-end-part"],[class~="@container/chat-composer"])';
 const popup=':is(dialog,[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[data-headlessui-state][role=listbox],[data-radix-menu-content],[data-radix-popper-content-wrapper]>div,[data-element-id$="-menu"],[data-element-id$="-popover"],[data-element-id$="-dropdown"],[data-element-id*="plugin-panel"],[data-element-id*="plugin-picker"]:not(button),[data-element-id*="chat-profile-modal"],[data-folio-popup])';
 const toolsBtn=':is([data-element-id*="plugin"][data-element-id$="button"],button[aria-label*="plugin" i],button[title*="plugin" i],[data-folio-tools])';
 const actionBar=':is([role=group][aria-label="Message actions" i],[role=group]:has(>[data-element-id=copy-message-button]),[data-element-id="message-actions"],[data-element-id="response-actions"],[data-element-id="message-action-bar"],[data-element-id="message-actions-container"],[data-folio-actions])';
 function composerTags(on){
  const live=new Map();
  function mark(n,key,val='1'){if(n){live.set(n,key);if(n.getAttribute(key)!==val)n.setAttribute(key,val)}}
  if(on){
   for(const n of document.querySelectorAll(endPart)){
    for(const b of n.querySelectorAll(pickerBtn)){
     const k=iconFor(b),index=['claude','gpt','gemini'].indexOf(k);
     const slot=b.querySelector(':scope > :is(img,svg,span,div):first-child');
     if(chosenArt()[index]&&slot&&!slot.textContent.trim()&&(slot.matches('img,svg')||slot.querySelector('img,svg')))mark(b,'data-folio-provider',k);
    }
    for(const b of n.querySelectorAll('button,[role=button],'+toolsBtn)){
     if(b.closest(popup)||b.matches(pickerBtn)||b.closest('[data-element-id="chat-input-textbox-container"]')&&!b.matches(toolsBtn))continue;
     const group=b.querySelector('[class*="-space-x"],[data-element-id*="plugin-icon-list"],[class*="avatars"]');
     if(!group&&!b.matches('[data-element-id*="plugin"],[aria-label*="plugin" i],[title*="plugin" i]'))continue;
     if(!group&&!b.querySelector('img,svg'))continue;
     mark(b,'data-folio-tools');
     if(group){
      const units=Array.from(group.children).filter(u=>u.matches('img,svg')||u.querySelector('img,svg'));
      const counter=Array.from(b.querySelectorAll('span,div')).find(e=>!e.children.length&&/^\+\d+$/.test(e.textContent.trim()));
      const extra=Math.max(0,units.length-3);
      if(counter&&extra)mark(counter,'data-folio-counter', '+'+(Number(counter.textContent.trim())+extra));
      mark(group,'data-folio-icons',extra&&!counter?'+'+extra:'');
      units.forEach((u,i)=>mark(u,'data-folio-unit',i<3?'show':'hide'));
     }
    }
   }
   for(const first of document.querySelectorAll('[data-element-id*="copy-message"],[data-element-id*="copy-response"],button[aria-label*="copy" i],button[title*="copy" i],button[aria-label*="复制"]')){
    if(first.closest('pre,code,'+popup+','+actionBar+':not([data-folio-actions])'))continue;
    let wrap=first.parentElement;
    for(let i=0;i<3&&wrap;i++,wrap=wrap.parentElement){
     if(wrap.matches('body,main,[data-message-role]'))break;
     if(wrap.querySelectorAll('button').length>=3&&/\d{1,2}:\d{2}/.test(wrap.textContent)&&wrap.textContent.trim().length<75){mark(wrap,'data-folio-actions');break}
    }
   }
   for(const n of document.querySelectorAll('[data-headlessui-portal] [class*="rounded"],[data-folio-panel] [class*="rounded"],'+endPart+' [class*="absolute"],'+endPart+' [class*="fixed"]')){
    if(n.matches('button,input,[role=switch],.fixed.inset-0,[data-headlessui-portal],[aria-hidden=true]')||n.querySelector(pickerBtn)||n.closest('[data-message-role]'))continue;
    if(n.querySelector('input[type=search],input[placeholder*="search" i],[role=option],[role=menuitem],[role=switch]')&&n.querySelectorAll('button,li,input,[role=option],[role=menuitem]').length>1)mark(n,'data-folio-popup');
   }
  }
  for(const a of ['data-folio-provider','data-folio-tools','data-folio-icons','data-folio-unit','data-folio-counter','data-folio-actions','data-folio-popup']){
   for(const n of document.querySelectorAll('['+a+']'))if(live.get(n)!==a)n.removeAttribute(a);
  }
 }
 const mcpItem='[data-mcp-name],[data-mcp-id],[data-plugin-type="mcp"],[data-element-id*="mcp-item"],[data-element-id*="mcp-server-item"]';
 const mcpNames=/^(?:ombre[\s_-]*brain|小冰箱|(?:mini|little)[\s_-]*fridge[.]?)(?=$|[\s·(（:：/]|mcp)/i;
 function identifyMcp(n){
  if(!n)return '';
  const label=[n.dataset.mcpName,n.dataset.pluginName,n.getAttribute('aria-label'),n.title?.baseVal||n.getAttribute('title'),n.getAttribute('alt'),n.textContent].find(t=>t&&t.length<110&&mcpNames.test(t.trim()));
  return !label?'':/^ombre/i.test(label.trim())?'brain':'fridge'
 }
 function mcpTags(on,marks){
  const tagged=new Map();
  if(on){
   for(const n of document.querySelectorAll('[data-folio-unit=show]')){
    const kind=identifyMcp(n)||identifyMcp(n.querySelector('[alt],[title],[aria-label],[data-plugin-name],[data-mcp-name]'));
    if(kind)tagged.set(n,kind);else if(n.matches(mcpItem)||n.querySelector(mcpItem))tagged.set(n,'rings');
   }
   for(const n of document.querySelectorAll(':is('+mcpItem+') :is(img,svg,.emoji),[data-folio-panel] :is(img,svg,.emoji,[data-element-id="plugin-icon"]),[data-element-id*="mcp"] :is(img,svg,.emoji),[data-mcp-name] :is(img,svg),[data-plugin-name] :is(img,svg),[data-element-id="main-content-area"] :is(li,button,[role=option]) :is(img,svg)')){
    if(n.closest(uiSkip+', [role=switch],[data-folio-unit], [data-element-id="chat-avatar-container"]'))continue;
    let p=n.parentElement;
    for(let i=0;p&&i<4;i++,p=p.parentElement){
     if(p.matches('body,ul,main,[role=dialog]')||p.querySelectorAll('[role=switch],li').length>1)break;
     if(p.querySelector('img,svg,.emoji,[data-element-id="plugin-icon"]')!==n)break;
     const k=identifyMcp(n)||identifyMcp(p)||(p.matches(mcpItem)||n.matches(mcpItem)?'rings':'');
     if(k){tagged.set(n,k);marks.delete(n);break}
    }
   }
  }
  for(const n of document.querySelectorAll('[data-folio-mcp]'))if(!tagged.has(n))delete n.dataset.folioMcp;
  for(const [n,k] of tagged){
   const choice=$(k+'Icon')?.value;
   const icon=choice&&choice!=='auto'?choice:k;
   if(n.dataset.folioMcp!==icon)n.dataset.folioMcp=icon;
  }
 }
 const drawerTab=/^(details|files|settings|history|详情|详细信息|詳情|文件|檔案|设置|設定|历史|历史记录|歷史紀錄)$/i;
 const drawerTabs='[role=tablist],[data-element-id*="chat-detail"],[data-element-id*="chat-info"],[role=tab],button,a,[role=button],.cursor-pointer';
 function detailsUI(on){
  const live=new Set();
  if(on)for(const tabs of document.querySelectorAll('[data-element-id="chat-info-tab-list"]')){
   const root=tabs.closest('[data-element-id="chat-info-panel"]');
   if(root){live.add(root);live.add(tabs);if(!root.hasAttribute('data-folio-detail'))root.dataset.folioDetail='';if(!tabs.hasAttribute('data-folio-tabs'))tabs.dataset.folioTabs=''}
  }
  if(on)for(const first of document.querySelectorAll(drawerTabs)){
   if(first.closest('[data-element-id="chat-info-panel"]'))continue;
   if(first.childElementCount>3||first.closest(uiSkip+' ,nav[data-element-id=workspace-bar]')||!/^\s*(details|详情|详细信息|詳情)\s*$/i.test(first.textContent))continue;
   let tabs=first.parentElement;
   for(let d=0;d<4&&tabs&&tabs!==document.body;d++,tabs=tabs.parentElement){
    if(tabs.querySelector('[data-message-role]'))break;
    const buttons=[...tabs.querySelectorAll('button,[role=tab],a,[role=button],.cursor-pointer')].filter(b=>drawerTab.test(b.textContent.trim())&&!b.querySelector('button,[role=tab],a'));
    if(buttons.length!==4)continue;
    let root=tabs.closest('[role=dialog],aside,[data-element-id="chat-info-panel"],[data-element-id="chat-details-panel"],[data-element-id="chat-details-sidebar"]');
    if(!root){
     root=tabs.parentElement;
     for(let i=0;root&&i<3&&root.children.length<=2&&!root.querySelector('[role=tabpanel],input,section,.overflow-y-auto,.grid')&&root.textContent.trim().length<=tabs.textContent.trim().length+3;i++)root=root.parentElement;
    }
    if(!root||root===document.body||root.querySelector('[data-message-role],[data-element-id="chat-input-textbox"]'))break;
    live.add(root);live.add(tabs);
    if(!root.hasAttribute('data-folio-detail'))root.dataset.folioDetail='';
    if(!tabs.hasAttribute('data-folio-tabs'))tabs.dataset.folioTabs='';
    break;
   }
  }
  for(const e of document.querySelectorAll('[data-folio-detail],[data-folio-tabs]'))if(!live.has(e)){delete e.dataset.folioDetail;delete e.dataset.folioTabs}
 }
 const uiSkip='[data-element-id="ai-response"],[data-element-id="user-message"],[contenteditable=true]';
 let uiFrame=0;
 function tagUI(on=true){
  uiFrame=0;
  const found=new Set(),marks=new Map();
  const candidates=new Set(on?document.querySelectorAll(scope):[]);
  if(on)for(const h of document.querySelectorAll('h1,h2,h3,[role=heading],input[placeholder*="plugin" i]')){
   if(h.closest(uiSkip)||!/^(chat profiles?|plugins?|mcps?\b|search plugins?|聊天配置|插件)/i.test((h.placeholder||h.textContent).trim()))continue;
   const panel=h.closest(scope+',section,aside,main')||h.parentElement?.parentElement;
   if(panel&&panel!==document.body)candidates.add(panel);
  }
  for(const p of candidates){
   if(p.closest(uiSkip)||p.querySelector('[data-element-id="chat-space-background"],[data-element-id="ai-response"]'))continue;
   const hint=(p.dataset.elementId||'')+' '+(p.getAttribute('aria-label')||'')+' '+p.textContent.trim().slice(0,110);
   const plugin=/plugins?|插件|web search.*code sandbox|\bmcps?\b/i.test(hint)||p.querySelector('input[placeholder*="plugin" i]');
   if(!plugin&&!/chat[- ]profiles?|聊天配置/i.test(hint))continue;
   found.add(p);if(!p.dataset.folioPanel)p.dataset.folioPanel='yes';
   if(!plugin){delete p.dataset.folioPlugins;continue}
   if(!p.dataset.folioPlugins)p.dataset.folioPlugins='1';
   for(const icon of p.querySelectorAll('img,svg,[data-element-id="plugin-icon"],[class*="plugin-icon"],[style*="background-image"],.emoji')){
    if(icon.closest('[data-element-id=plugins-manager-model-tools-section-button],[data-element-id=plugins-manager-store-tab],[data-element-id=plugins-manager-plugins-section-button]'))continue;
    if(icon.closest(uiSkip+', [role=switch],[data-element-id="chat-avatar-container"]'))continue;
    let row=icon.parentElement;
    for(let j=0;j<4&&row&&row!==p;j++,row=row.parentElement){
     const label=row.textContent.trim().toLowerCase().replace(/\s+/g,' ');
     if(!label||label.length>86)continue;
     if(/web search|code sandbox|网页搜索|代码沙盒/.test(label))break;
     const match=Object.keys(icons).find(n=>label.startsWith(n))||row.matches('[data-plugin-type=builtin],[data-built-in=true]');
     const item=row.matches('button,[role=button],.cursor-pointer,li,[role=option],[role=menuitem],[data-element-id*="plugin-item"],[data-plugin-id]')||row.querySelector('[role=switch],input[type=checkbox]');
     if(!match&&!item&&!(icon.matches('img,.emoji,[class*="plugin-icon"],[data-element-id="plugin-icon"]')&&row.matches('.flex,.grid,[data-custom-plugin],[data-plugin-type=custom]')))continue;
     if(!match&&row.querySelectorAll('li,[role=option],[role=switch]').length>1)break;
     if(row.querySelector('img,svg,[data-element-id="plugin-icon"],[class*="plugin-icon"],[style*="background-image"],.emoji')!==icon)break;
     if(!match&&/^(chat profiles?|plugins?|mcps?|skills|search|installed|store|settings|add|manage|browse|done|close)\b/.test(label))break;
     const custom=row.matches('[data-custom-plugin],[data-plugin-type=custom]')||/custom-plugin/.test(row.dataset.elementId||'');
     marks.set(icon,match&&!custom?'original':'square');break;
    }
   }
  }
  for(const n of document.querySelectorAll('[data-folio-plugins]'))if(!found.has(n)||!on)delete n.dataset.folioPlugins;
  composerTags(on);mcpTags(on,marks);detailsUI(on);
  for(const p of document.querySelectorAll('[data-folio-panel]'))if(!found.has(p))delete p.dataset.folioPanel;
  for(const i of document.querySelectorAll('[data-folio-glyph]'))if(!marks.has(i))delete i.dataset.folioGlyph;
  for(const [i,k] of marks)if(i.dataset.folioGlyph!==k)i.dataset.folioGlyph=k;

 }
 const uiWatch=new MutationObserver(ms=>{
  if(!uiFrame&&ms.some(m=>!conversationOnly(m)&&!(m.target.parentElement?.closest(uiSkip+',.folio-local-mark')||m.target.matches?.(uiSkip+',.folio-local-mark'))&&(m.type==='characterData'?m.target.parentElement?.closest('[data-folio-panel],[data-folio-unit]'):m.type==='attributes'?m.target.closest(pickerBtn+',[data-folio-unit],[data-folio-panel],[data-mcp-name],[data-plugin-name]'):[...m.addedNodes,...m.removedNodes].some(n=>(n.nodeType===3&&m.target.closest?.('[data-folio-panel],[data-folio-unit]'))||(n.nodeType===1&&!n.matches('.folio-local-mark'))))))uiFrame=requestAnimationFrame(()=>tagUI());
 });

 const toolAnchor='[data-element-id=tool-use-details-button],[data-element-id=tool-use-error-button],[data-element-id=tool-call-input-copy-button],[data-element-id=tool-call-output-copy-button]';
 function styleHistory(a){
  const inline=a.dataset.elementId.startsWith('tool-use');
  const row=inline?a.closest('.truncate')?.parentElement:a.closest('.space-y-5');
  if(!row||row.closest('pre,code,[data-element-id=user-message]'))return;
  const header=inline?row:row.firstElementChild;
  const icon=inline?row.querySelector(':scope > .w-5'):header?.querySelector('.shrink-0.text-slate-500');
  const title=inline?row.querySelector('.truncate'):header?.querySelector('.break-words');
  row.setAttribute(inline?'data-folio-brief':'data-folio-io','');
  if(!inline)row.closest('[role=dialog],dialog,[id^=headlessui-dialog-panel]')?.setAttribute('data-folio-tool-window','');
  if(!icon)return;
  const kind=identifyMcp(icon)||identifyMcp(title)||Array.from(title?.querySelectorAll('.font-semibold')||[]).map(identifyMcp).find(Boolean);
  if(!kind){delete icon.dataset.folioToolIcon;return}
  const choice=$(kind+'Icon').value;
  icon.dataset.folioToolIcon=choice==='auto'?kind:choice;
 }
 const historyObserver=new MutationObserver(records=>{
  const anchors=new Set();
  for(const m of records){
   const row=m.target.parentElement?.closest('[data-folio-brief],.flex.gap-x-4');
   if(row){const anchor=row.closest('.space-y-5')?.querySelector(toolAnchor)||row.querySelector(toolAnchor);if(anchor)anchors.add(anchor)}
   for(const n of m.addedNodes)if(n.nodeType===1){
    if(n.matches(toolAnchor))anchors.add(n);
    n.querySelectorAll(toolAnchor).forEach(a=>anchors.add(a))
   }
  }
  for(const a of anchors)if(a.isConnected)styleHistory(a)
 });
 function panelsOn(on){
  historyObserver.disconnect();
  if(on){document.querySelectorAll(toolAnchor).forEach(styleHistory);historyObserver.observe(document.body,{childList:true,subtree:true,characterData:true})}

  uiWatch.disconnect();cancelAnimationFrame(uiFrame);uiFrame=0;tagUI(on);
  if(on)uiWatch.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['src','data-model','data-model-name','aria-label','alt','title','data-mcp-name','data-plugin-name']});
 }
 function updateWeight(){
  const width=$('stroke').value+'px';
  $('stroke').previousElementSibling.textContent=$('stroke').value+' px';
  host.style.setProperty('--folio-weight',width);
  if($('off').checked)document.documentElement.style.removeProperty('--folio-weight');
  else document.documentElement.style.setProperty('--folio-weight',width);
 }
 let artRevision=0;
 function chosenArt(){return ['claude','openai','gemini'].map((k,i)=>names.has(k)?source(names.get(k)):art[i]||'')}
 const extraKey='folio-icons-custom-1', names=new Map(), rawText=new WeakMap();
 const normal=x=>x.trim().toLowerCase().replace(/[.。]+$/,'').replace(/\s+/g,' ');
 const paths={
  square:'M8 8H16V16H8Z',circle:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18',
  book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
  file:'M5 2H14L20 8V22H5ZM14 2V8H20M9 12H16M9 16H14',
  box:'M2 7L12 2L22 7L12 12ZM2 7V17L12 22L22 17V7M12 12V22M7 4.5L17 9.5',
  list:'M4 4H20V20H4ZM8 12L11 15L17 9',
  chart:'M3 20V4M3 20H21M8 16V11M13 16V6M18 16V9',
  calc:'M4 7H10M7 4V10M14 7H20M4 14L10 20M10 14L4 20M14 15H20M14 19H20',
  image:'M3 4H21V20H3ZM3 16L9 10L16 18M14 15L18 11L21 14M16 8h.5',
  web:'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20M2 12H22M12 2Q3 12 12 22Q21 12 12 2',
  heart:'M12 21L3 12C-2 4 7 0 12 7C17 0 26 4 21 12Z'
 };
 const vector=k=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="'+paths[k]+'" stroke="black" stroke-width="1.8" fill="'+(k==='square'?'black':'none')+'" stroke-linecap="round" stroke-linejoin="round"/></svg>');
 const allowed=v=>typeof v==='string'&&(Object.hasOwn(paths,v)||['brain','rings','fridge'].includes(v)||/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(v));
 try{for(const [k,v] of JSON.parse(localStorage.getItem(extraKey)||'[]'))if(typeof k==='string'&&allowed(v))names.set(k,v)}catch{}
 function listNames(){
  const entries=new Set(['Ombre Brain','little fridge','Web Search','Code Sandbox','Claude','OpenAI','Gemini','DeepSeek','OpenRouter','Amazon Bedrock',...names.keys()]);
  for(const e of document.querySelectorAll('[data-mcp-name],[data-plugin-name],[data-model-name],[data-provider-name]')){
   const v=e.dataset.mcpName||e.dataset.pluginName||e.dataset.modelName||e.dataset.providerName;
   if(v&&v.length<90)entries.add(v)
  }
  for(const row of document.querySelectorAll('[data-element-id=plugins-list-item],[data-provider-item]')){
   const name=row.querySelector('.truncate .font-medium,.truncate')?.textContent.trim();
   if(name&&name.length<90)entries.add(name)
  }
  $('choices').replaceChildren(...Array.from(entries,v=>new Option(v,v)))
 }
 function sample(){
  const k=normal($('targetName').value),v=names.get(k);
  $('symbol').value=v&&v.startsWith('data:')?'uploaded':v||'auto';
  const preview=$('symbolPreview');
  preview.style.backgroundColor=v?'var(--custom-ink)':'var(--bubble)';
  preview.style.webkitMask=v?'url("'+source(v)+'") center/contain no-repeat':'none';
  $('iconMessage').textContent=v?'已保存 · 可随时替换或恢复':'按名称匹配 · 未自定义'
 }
 const baseArt={rings:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMS42IiBmaWxsPSJub25lIj48Y2lyY2xlIGN4PSI4LjI1IiBjeT0iMTMuOSIgcj0iNi4yIi8+PGNpcmNsZSBjeD0iMTUuNzUiIGN5PSIxMC4xIiByPSI2LjIiLz48L3N2Zz4=",brain:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMiAxLjE5YTEwLjgxIDEwLjgxIDAgMCAwIDAgMjEuNjJaIi8+PHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iLjg2IiBkPSJNMTIgMS42MmExMC4zOCAxMC4zOCAwIDAgMSAwIDIwLjc2Ii8+PHBhdGggc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iLjc4IiBkPSJNMTEuOSAxMkgyMi41Ii8+PC9zdmc+",fridge:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48ZyBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIxLjIyIj48cmVjdCB4PSI1IiB5PSIxLjYiIHdpZHRoPSIxNCIgaGVpZ2h0PSIyMC44IiByeD0iMy43NSIvPjxwYXRoIGQ9Ik01IDkuMzVoMTRNOC4xIDUuNXYxLjY1bTAgNi4xdjMuOSIvPjwvZz48L3N2Zz4="};
 function source(v){return Object.hasOwn(paths,v)?vector(v):baseArt[v]||v}
 function saveIcon(v,key=normal($('targetName').value)){
  if(!key||key.length>100){$('iconMessage').textContent='请先填写工具或模型名称';return}
  const old=new Map(names);
  if(v==='auto')names.delete(key);else if(allowed(v))names.set(key,v);else return;
  try{localStorage.setItem(extraKey,JSON.stringify([...names]))}catch{names.clear();old.forEach((x,k)=>names.set(k,x));$('iconMessage').textContent='空间不足，原设置已保留';return}
  artRevision++;listNames();sample();apply()
 }
 $('iconCenter').ontoggle=()=>{if($('iconCenter').open){listNames();sample()}};
 $('targetName').oninput=sample;
 $('symbol').onchange=e=>saveIcon(e.target.value);
 $('restoreSymbol').onclick=()=>saveIcon('auto');
 $('clearSymbols').onclick=()=>{if(confirm('清除所有自定义图标？原始图标包会保留。')){localStorage.removeItem(extraKey);names.clear();artRevision++;sample();listNames();apply()}};
 $('uploadSymbol').onclick=()=>$('symbolFile').click();
 $('symbolFile').onchange=async e=>{
  const f=e.target.files[0],k=normal($('targetName').value);e.target.value='';
  if(!f)return;
  try{
   if(f.size>1048576)throw Error();
   let file=f;
   if(/\.svg$/i.test(f.name)||f.type==='image/svg+xml'){
    const text=await f.text();if(/<!DOCTYPE|<\?xml-stylesheet|url\s*\(|@import|\\/i.test(text))throw Error();
    const doc=new DOMParser().parseFromString(text,'image/svg+xml');
    if(doc.documentElement.localName!=='svg')throw Error();
    for(const el of doc.querySelectorAll('*')){
     if(!/^(svg|g|path|circle|rect|ellipse|line|polyline|polygon|title|desc)$/.test(el.localName))throw Error();
     if([...el.attributes].some(a=>/^(on|href|style|src|base)/i.test(a.localName)||/url\s*\(/i.test(a.value)))throw Error()
    }
    doc.documentElement.setAttribute('width','128');doc.documentElement.setAttribute('height','128');file=new Blob([new XMLSerializer().serializeToString(doc)],{type:'image/svg+xml'})
   }else if(new Uint8Array(await f.slice(0,4).arrayBuffer()).join()!=='137,80,78,71')throw Error();
   const img=new Image();img.src=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)});await img.decode();
   if(!img.width||!img.height)throw Error();
   const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
   const ctx=canvas.getContext('2d'),scale=120/Math.max(img.width,img.height),w=img.width*scale,h=img.height*scale;
   ctx.drawImage(img,(128-w)/2,(128-h)/2,w,h);
   const px=ctx.getImageData(0,0,128,128),d=px.data;
   const offset=4*(Math.ceil((128-h)/2+1)*128+Math.ceil((128-w)/2+1));
   if(d[offset+3]>245){
    const bg=d.slice(offset,offset+3);
    for(let i=0;i<d.length;i+=4)d[i+3]*=Math.min(1,Math.hypot(d[i]-bg[0],d[i+1]-bg[1],d[i+2]-bg[2])/100);
    ctx.putImageData(px,0,0)
   }
   saveIcon(canvas.toDataURL(),k)
  }catch{$('iconMessage').textContent='请选择 1 MB 内的 PNG 或仅含静态图形的 SVG'}
 };
 const mdTargets='[data-element-id=user-message],:is([data-element-id=selected-chat-item],[data-element-id=custom-chat-item],[data-element-id=sidebar-chat-item]) :is(.truncate,.line-clamp-1,.text-xs,[data-element-id*=chat-preview],[data-element-id*=chat-snippet],[data-element-id=chat-title])';
 const noMd='[data-folio-inline],textarea,input,button[aria-label],pre,code,a,script,style,svg,[contenteditable=true],[data-folio-inline] *,[data-element-id=ai-response]';
 function formatText(el){
  if(el.closest(noMd)||el.childNodes.length!==1||el.firstChild.nodeType!==3)return;
  const txt=el.textContent;if(txt.length>60000||!/[~*`]/.test(txt))return;
  const frag=document.createDocumentFragment();let last=0;
  for(const m of txt.matchAll(/(?<![\\*])([*]{1,3})(?![\s*])([^*\n]+?)(?<!\s)\1(?!\*)|(?<!\\)~~([^~\n]+)~~|(?<!\\)`([^`\n]+)`/gu)){
   frag.append(txt.slice(last,m.index));last=m.index+m[0].length;
   const node=document.createElement(m[4]?'code':m[3]?'s':m[1].length===1?'em':'strong');
   if(m[1]?.length===3)node.append(document.createElement('em'));
   (node.firstChild||node).textContent=m[2]||m[3]||m[4]||m[5];frag.append(node)
  }
  if(last){frag.append(txt.slice(last));rawText.set(el,{txt,view:frag.textContent});el.dataset.folioInline='';el.replaceChildren(frag)}
 }
 const iconRows='[data-element-id=plugins-list-item],[data-element-id=models-list-list] .cursor-pointer,[data-element-id=model-picker-menu-item],[data-element-id=api-keys-provider-open-button],[data-element-id*=model-item],[data-element-id*=provider-item],[data-element-id*=model-list] .cursor-pointer,[data-element-id*=provider-card],[data-mcp-name],[data-plugin-name],[data-provider-name],[data-model-name],[data-plugin-id],[data-mcp-id],[data-element-id=plugins-nav-plugin-menu-item],[data-element-id=model-picker-model-item],[data-element-id=plugins-user-settings-item],[data-folio-brief],[data-folio-io] > :first-child,[data-folio-unit=show],[data-folio-plugins] :is(li,.cursor-pointer,[role=menuitem]),[data-element-id*=model] [role=option]';
 const nativeCache=new WeakMap();
 function imageMask(img){
  if(!img.complete||!img.naturalWidth)return '';
  const saved=nativeCache.get(img);
  if(saved?.src===img.currentSrc)return saved.url;
  const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  let url='';
  try{
   ctx.drawImage(img,0,0,64,64);
   const px=ctx.getImageData(0,0,64,64),d=px.data;
   let base=null,cnt=0,transparent=0;
   const buckets=new Map();
   for(let i=0;i<d.length;i+=4){
    if(d[i+3]<60){transparent++;continue}
    const x=i/4%64,y=Math.floor(i/256);
    if((x-32)**2+(y-32)**2<24**2)continue;
    const k=(d[i]>>4)*256+(d[i+1]>>4)*16+(d[i+2]>>4);
    const f=(buckets.get(k)||0)+1;buckets.set(k,f);
    if(f>cnt){base=d.slice(i,i+3);cnt=f}
   }
   if(base&&cnt>320&&transparent<1300){
    let visible=0;
    for(let i=0;i<d.length;i+=4){
     const dist=Math.hypot(d[i]-base[0],d[i+1]-base[1],d[i+2]-base[2]);
     d[i+3]*=Math.max(0,Math.min(1,(dist-16)/95));if(d[i+3]>48)visible++
    }
    if(visible>60&&visible<3000){ctx.putImageData(px,0,0);url=canvas.toDataURL()}
   }else if(transparent>=1300)url=canvas.toDataURL()
  }catch{}
  nativeCache.set(img,{src:img.currentSrc,url});return url
 }
 function loadNative(e){if(e.target.tagName==='IMG'){const r=e.target.closest(iconRows);if(r)drawRow(r)}}
 const cleanups=new WeakMap();
 function drawRow(row){
  if(row.closest('[data-agent-id],[data-character-id],[data-element-id=user-message],pre,code'))return;
  const icon=row.querySelector('[data-folio-tool-icon],[data-folio-mcp],[data-folio-glyph]')||row.querySelector('img,svg,.emoji');
  if(!icon||icon.closest('[role=switch],[data-element-id*=user-avatar],[data-agent-id],[data-character-id]')||icon.matches('img[src*="avatars/"]'))return;
  const prev=cleanups.get(row);
  const key=normal(row.dataset.mcpName||row.dataset.pluginName||row.dataset.providerName||row.dataset.modelName||row.getAttribute('title')||row.querySelector('.truncate .font-medium')?.textContent||row.querySelector('.break-words,.font-semibold,.truncate')?.textContent||icon.getAttribute('alt')||row.textContent.slice(0,95));
  const named=[...names.keys()].sort((a,b)=>b.length-a.length).find(k=>key===k||key.startsWith(k+' ')||normal(row.dataset.elementKey||'')===k);
  const kind=Object.keys(icons).find(k=>key.startsWith(k));
  const model=row.matches('[data-model-name],[data-provider-name],[data-element-id*=model],[data-element-id*=provider],[data-element-id*=model-list] *');
  const brand=/^(claude|anthropic)/.test(key)?0:/^(gpt|openai|chatgpt)/.test(key)?1:/^gemini/.test(key)?2:-1;
  const native=icon.tagName==='IMG'&&(model||kind)&&!named?imageMask(icon):'';
  const v=named?names.get(named):model?(brand<0?native:chosenArt()[brand]||native):kind&&!/web search|code sandbox/.test(key)?(native||icons[kind]):null;
  if(model&&icon.matches('svg')&&!v&&icon.parentElement.childElementCount===1&&icon.parentElement!==row)icon.parentElement.dataset.folioBrand='';
  if(model&&v&&icon.parentElement.dataset.folioBrand!==undefined)delete icon.parentElement.dataset.folioBrand;
  
  if(icon.closest('[data-folio-custom]')&&icon.closest('[data-folio-custom]')!==prev&&!v)return;
  const target=icon.matches('svg')&&icon.parentElement.childElementCount===1&&icon.parentElement!==row&&!icon.parentElement.matches('button')?icon.parentElement:icon;
  if(prev&&prev!==target)unmask(prev);
  if(!v){if(prev)unmask(prev);return}
  target.setAttribute('data-folio-custom',model?'model':'tool');target.style.setProperty('--fc-mask','url("'+source(v)+'")');cleanups.set(row,target)
 }
 function unmask(n){n.removeAttribute('data-folio-custom');n.style.removeProperty('--fc-mask')}
 const miniWatch=new MutationObserver(changes=>{
  const queue=new Set();
  for(const m of changes){
   const el=m.target.nodeType===1?m.target:m.target.parentElement;
   if(el?.closest('pre,code,textarea,[contenteditable=true]'))continue;
   if(el?.closest('[data-element-id=ai-response]')&&!el.closest('[data-folio-brief]')&&m.type==='characterData')continue;
   if(el?.closest('[data-folio-inline]')&&el.closest('[data-folio-inline]').childElementCount)continue;
   if(el?.closest(mdTargets+','+iconRows))queue.add(el.closest(mdTargets+','+iconRows));
   for(const n of m.addedNodes)if(n.nodeType===1&&!n.closest('pre,code,[data-folio-inline],.folio-local-mark'))queue.add(n)
  }
  for(const n of queue)if(n.isConnected)scan(n)
 });
 function scan(n){
  if($('inlineMD').checked){
   const work=el=>{
    if(el.dataset.folioInline!==undefined&&!el.children.length){delete el.dataset.folioInline;rawText.delete(el)}
    formatText(el);for(const x of el.querySelectorAll('div,span,p'))formatText(x)
   };
   if(n.matches(mdTargets))work(n);
   n.querySelectorAll(mdTargets).forEach(work)
  }
  if(n.matches(iconRows))drawRow(n);
  n.querySelectorAll(iconRows).forEach(drawRow)
 }
 function extras(s){
  miniWatch.disconnect();document.removeEventListener('load',loadNative,true);
  if(s.off||!s.inlineMD)for(const el of document.querySelectorAll('[data-folio-inline]')){
   const old=rawText.get(el);if(old&&old.view===el.textContent)el.textContent=old.txt;
   rawText.delete(el);delete el.dataset.folioInline
  }
  document.querySelectorAll('[data-folio-custom]').forEach(unmask);
  document.querySelectorAll('[data-folio-brand]').forEach(n=>delete n.dataset.folioBrand);
  if(!s.off){document.addEventListener('load',loadNative,true);scan(document.body);miniWatch.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['data-model-name','data-plugin-name','data-mcp-name','data-provider-name','alt']})}
 }

 // Cache one visible message while reading. Correct only a real prepend above it.
 const scrollBox='[data-element-id="chat-space-middle-part"]',lineSel='[data-element-id="response-block"][data-element-key]';
 let anchor=null,bound=null,measure=0,adjust=0;
 function rememberLine(){
  measure=0;
  const box=bound;
  if(!box?.isConnected||box.clientHeight<40||box.scrollHeight-box.clientHeight-box.scrollTop<48){anchor=null;return}
  const rect=box.getBoundingClientRect(),x=rect.left+rect.width*.55;
  for(const k of [.28,.54,.8,.08]){
   const row=document.elementFromPoint(x,rect.top+k*rect.height)?.closest(lineSel);
   if(!row||!box.contains(row))continue;
   const wrap=row.closest('.dynamic-chat-content-container')||box;
   let child=row;while(child.parentElement!==wrap&&child.parentElement)child=child.parentElement;
   anchor={row,child,wrap,id:row.dataset.elementKey,y:row.getBoundingClientRect().top,top:box.scrollTop,width:box.clientWidth};return
  }
  anchor=null
 }
 function trackScroll(){if(!adjust&&!measure)measure=requestAnimationFrame(rememberLine)}
 const above=new MutationObserver(changes=>{
  const a=anchor;if(!a||adjust||!a.row.isConnected||!a.child.isConnected)return;
  if(!changes.some(m=>m.target===a.wrap&&[...m.addedNodes].some(n=>n.nodeType===1&&n.isConnected&&(n.compareDocumentPosition(a.child)&Node.DOCUMENT_POSITION_FOLLOWING)&&(n.matches(lineSel)||n.querySelector(lineSel)))))return;
  cancelAnimationFrame(measure);measure=0;
  adjust=requestAnimationFrame(()=>{
   adjust=0;
   const box=bound;
   if(!box||!a.row.isConnected||!box.contains(a.row)||a.row.dataset.elementKey!==a.id||box.clientWidth!==a.width)return trackScroll();
   const shift=a.row.getBoundingClientRect().top-a.y,advance=box.scrollTop-a.top;
   // Native anchoring or the app may already have compensated. Never correct twice.
   if(shift>2&&shift+advance>2&&Math.abs(advance)<box.clientHeight*.7&&box.scrollTop>=0){
    box.scrollTop+=shift+Math.min(advance,0)
   }
   trackScroll()
  })
 });
 function attachReader(box){
  if(bound===box)return;
  if(bound)bound.removeEventListener('scroll',trackScroll);
  above.disconnect();cancelAnimationFrame(measure);cancelAnimationFrame(adjust);adjust=measure=0;anchor=null;bound=box;
  if(box){
   box.addEventListener('scroll',trackScroll,{passive:true});
   above.observe(box,{childList:true,subtree:true});trackScroll()
  }
 }
 function keepReading(on){attachReader(on?document.querySelector(scrollBox):null)}

 function apply(){
 updateWeight();
 const s=read(),classic=s.scheme==='classic';
 const dark=s.scheme==='dark'||((s.scheme==='auto'||classic)&&mode.matches);
 const name=classic?(dark?'ember':'apricot'):s.theme;
 if(classic)$('theme').value=name;
 const night={apricot:'241F1C 302823 49362C 342B26 D9CBBF CD9876 A99A8F CF8B83',moss:'1D2420 26302A 35483D 29352E CDD5CA 91AC97 98A699 C98982',ember:'222220 2A2B27 3B4036 30312E D2CFC7 A3AB91 A3A097 CC8980'};
 const [bg,side,bubble,input,text,accent,muted,danger='#983D37']=(dark?night[name]:themes[name][0]).split(' ').map((v,i)=>'#'+(dark&&(i===4||i===6)?v.match(/../g).map(h=>{const n=parseInt(h,16);return Math.round(n+(255-n)*s.contrast*(i===4?1:.64)/100).toString(16).padStart(2,'0')}).join(''):v));
 const ink=s.ink==='text'?text:accent;host.style.setProperty('--custom-ink',ink);
 panel.style.colorScheme=dark?'dark':'light';
 const print=s.face==='print',latin=print?'IM Fell English':'Sorts Mill Goudy';
 const chinese=(print&&fonts.length===3?'"Huiwen-mincho",':localCN?'FolioLocalCN,':'')+'"Songti SC","宋体-简","STSongti-SC-Regular","STSong"';
 const stack='FolioQuotes,FolioHyphen,FolioFigures,'+'"'+latin+'",FolioRU,FolioKO,FolioJP,'+chinese+',Georgia,"Apple Color Emoji",serif';
 const exclude='[class*=material-symbols],[class*=fa-],[class*=icon-],.monaco-editor,.monaco-editor *,.cm-editor,.cm-editor *,[role=img],[role=img] *,[data-language] code *,pre,pre *,code,code *,kbd,samp,svg,svg *,math,math *,.katex,.katex *,mjx-container,mjx-container *,[class*="material-symbol"],[class*="material-icon"],[class*="font-mono"],[class*="font-mono"] *,[class*="iconfont"],[class*="emoji"],[class*="hljs"],[contenteditable=true]:not([data-element-id="chat-input-textbox"])';
 if(s.off)document.documentElement.style.removeProperty('--folio-tint');else document.documentElement.style.setProperty('--folio-tint',ink);
 for(const [k,v] of Object.entries({paper:bg,text,edge:accent,bubble,face:stack}))host.style.setProperty('--'+k,v);
 const leading=Math.max(+s.leading,+s.size+6);$('leading').value=leading;
 for(const e of root.querySelectorAll('input[type=range]'))e.previousElementSibling.textContent=e.value+(e.id==='contrast'?'%':' px');
 const type='font-family:'+stack+'!important;font-size:'+s.size+'px!important;line-height:'+leading+'px!important;-webkit-text-stroke:var(--folio-weight) currentColor!important;color:'+text+'!important';
 $('liveSample').style.cssText=type;
 const el=id=>'[data-element-id="'+id+'"]',msg=':is('+el('ai-response')+','+el('user-message')+')';
 const list='html body :is(html body *)[data-element-id]:is('+['side-bar-background','sidebar-beginning-part','sidebar-middle-part','sidebar-chat-item','custom-chat-item','selected-chat-item','chat-folder','chat-folder-item','workspace-bar','search-chats-bar','search-results-list'].map(el).join(',')+')';
 const top='html body :is('+['chat-space-beginning-part','chat-space-end-part','current-chat-title','chat-input-actions','chat-input-textbox-container','chat-header-more-menu','model-picker-menu','model-picker-menu-button','chat-input-options-menu','chat-conversation-starter-item'].map(el).join(',')+')';
 const page=':is([data-element-id="main-content-area"],[data-element-id="settings-container"],main):not([data-element-id="chat-space-background"],:has([data-element-id="chat-space-background"]),[data-message-role] *)';

 const rule=dark?({moss:'#405B4B',apricot:'#654C40',ember:'#52584D'})[name]:({moss:'#D7D9CF',apricot:'#E6D8CA',ember:'#D5D6CE'})[name];
 entry.style.backgroundColor=bubble;entry.style.color=text;
 const call=':is([data-element-id=provider-tool-call-block],[data-element-id="tool-call"],[data-element-id="tool-call-block"],[data-element-id="tool-invocation"],[data-element-id="plugin-call"],[data-element-id="function-call"],[data-element-id="tool-result"],[data-tool-call-id],details:has(>summary[data-element-id*="tool-call"]),details:has(>summary[data-element-id*="plugin-call"]))';
 const tool='html body:is(body,#folio-tools) :is([data-element-id=chat-space-background],[data-activity-message-uuids],[data-element-id="response-block"],[data-element-id="chat-space-middle-part"],[data-element-id="ai-response"]) '+call+':not('+call+' *,button,summary,pre,code,[data-element-id="user-message"] *)';
 const historyTool='html body:is(body,#folio-history):is(body,#folio-card) :is([data-element-id=provider-tool-call-block],[data-element-id=tool-use-details-button],[data-element-id=tool-use-error-button])';
 const callModal='html body:is(body,#folio-tools) :is([data-element-id=chat-tool-call-detail-dialog],[data-element-id=simple-chat-tool-call-dialog])';
 css.textContent=s.off?'':`
 ${el('chat-space-background')},${el('chat-space-middle-part')}{background-color:${bg}!important;color:${text}!important}
 ${el('side-bar-background')},${el('nav-sidebar-container')}{background-color:${side}!important;color:${text}!important}
 ${el('user-message')}{background-color:${bubble}!important;border-radius:16px!important}
 ${el('ai-response')}{background-color:${bg}!important}
 ${msg},${msg} :is(p,li,blockquote,td,th,.prose):not(pre *){${type}}
 ${msg} :is(h1,h2,h3,h4,strong){color:${text}!important;font-family:${stack}!important}
 ${msg} :is(pre,code,button,svg,math,.katex){-webkit-text-stroke:0!important}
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
html body [data-element-id="chat-space-beginning-part"]{border-bottom:1px solid ${rule}!important}
html body :is([data-element-id="current-chat-title"],[data-element-id="model-picker-menu-button"],[data-element-id="model-picker-model-item"],[data-element-id="model-picker-menu-item"],[data-element-id="chat-conversation-starter-item"]){font-family:${stack}!important;font-variant-numeric:lining-nums!important}
html body :is([data-element-id="model-picker-menu"],[data-element-id="chat-input-options-menu"],[data-element-id="chat-header-more-menu"],[data-element-id="chat-conversation-starter-item"]){background:${input}!important;border:1px solid ${rule}!important;border-radius:16px!important}
${top} :is([aria-selected=true],[data-focus],[data-element-id="model-picker-model-item"]:active){background:${bubble}!important}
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
html body ${selector} > summary[data-folio-title]::before{content:none;color:${accent};font-size:14px}
html body ${selector} > summary[data-folio-title]::after{content:attr(data-folio-title);order:1;font-variant-numeric:lining-nums}
html body ${selector} > summary[data-folio-title] > span:nth-child(2){order:2}
html body ${selector} > div{border:0!important;background:none!important;padding:0!important}
html body ${selector} > div > [data-element-id="thinking-block-collapse-button"]{display:none!important}
html body ${selector} :is(summary,div,p,li,ul,ol,blockquote,.prose):not(pre *,em *,i *,strong *,b *){font-family:${stack}!important;font-size:${s.think}px!important;line-height:1.7!important;font-style:normal!important;font-weight:400!important;color:${muted}!important;-webkit-text-stroke:0!important}
html body ${selector} :is(em,i){font-style:italic!important}
html body ${selector} :is(strong,b){font-weight:700!important}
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
html body ${statusSel}{font:400 ${s.statusSize}px/1.6 ${stack}!important;color:${muted}!important;display:inline-flex!important;align-items:center;gap:6px!important;background:transparent!important;height:auto!important;min-height:38px}
html body ${statusSel}[data-folio-title] > span:first-child{display:none!important}
html body ${statusSel}[data-folio-title]::before{content:none;color:${accent}}
html body ${statusSel}[data-folio-title]::after{content:attr(data-folio-title);order:1;font-variant-numeric:lining-nums}
html body ${statusSel}[data-folio-title] > svg{order:2}
html body ${selector} :is(h1,h2,h3,h4,h5,h6,strong,b){font:700 ${s.think}px/1.7 ${stack}!important;color:${muted}!important}
html body ${selector} :is(div,p,li,blockquote,h1,h2,h3,h4,h5,h6){border-inline-start:0!important;padding-inline-start:0!important}
html body [data-element-id="chat-space-end-part"] [data-element-id="chat-input-textbox"]{background:${input}!important;color:${text}!important;-webkit-text-fill-color:${text}!important}
html body .dynamic-chat-content-container{padding-inline:clamp(16px,5vw,24px)!important}
html body ${aiRow}:not(:has([data-element-id="response-select-panel"])){position:relative!important;box-sizing:border-box!important;padding-inline:34px 3px!important;padding-block:8px!important;background:transparent!important;border:none!important;border-radius:0!important;box-shadow:none!important}
html body ${aiRow}[data-reader-icon] [data-element-id="ai-response"],html body ${aiRow}[data-reader-icon] > .w-full{background:transparent!important;box-shadow:none!important;border:none!important;border-radius:0!important;overflow-wrap:anywhere}
html body ${aiRow}[data-reader-icon] > .folio-local-mark{position:absolute!important;inset-inline-start:0!important;top:${6+(leading-22)/2}px!important;display:grid!important;place-items:center;width:22px!important;height:22px!important;line-height:22px!important;color:${accent}!important;-webkit-text-fill-color:currentColor!important;font-size:21px!important;pointer-events:none!important;z-index:2}
html body ${aiRow}[data-reader-icon="none"]::before{content:none}
html body ${aiRow}[data-reader-icon]:not([data-reader-icon="none"]) [data-element-id="chat-avatar-container"]:has(${chatAvatar}){display:block!important;position:absolute!important;inset-inline-start:-4px!important;top:6px!important;opacity:0!important}
html body ${aiRow}[data-reader-icon] ${chatAvatar}{display:flex!important}
html body ${aiRow}[data-reader-icon="personal"]:has(${chatAvatar} img)::before{content:none}
html body ${aiRow}[data-reader-icon="personal"] [data-element-id="chat-avatar-container"]:has(${chatAvatar} img){opacity:1!important;inset-inline-start:0!important;top:12px!important}
html body ${aiRow}[data-reader-icon="personal"] :is(${chatAvatar},${chatAvatar} img){width:23px!important;height:23px!important;border-radius:50%!important}

html body [data-activity-message-uuids] > div{padding-inline-start:34px!important}
html body ${aiRow}[data-reader-icon="none"]{padding-block:0!important;margin-block:0!important}
@font-face{font-family:FolioQuotes;src:local("TimesNewRomanPSMT"),local("Times New Roman"),local("Times"),local("Georgia"),local("Arial");unicode-range:U+2018-201F}
@font-face{font-family:FolioHyphen;src:local("TimesNewRomanPSMT"),local("Times New Roman"),local("Times"),local("Arial");unicode-range:U+0030-0039,U+002D,U+00AD,U+2010-2015,U+2032-2033,U+007E,U+005F,U+002B,U+003C-003E,U+00B1,U+00D7,U+00F7,U+2212}
html body,html body :is(div,section,article,ul,ol,li,p,button,select,option,input,textarea,dialog,main,nav,header,footer,h1,h2,h3,h4,h5,h6,span,a,small,em,strong,i,b,table,tr,th,td,label,details,summary,time,blockquote,output,[data-element-id]):not(${exclude}),html body ${selector} summary::after,html body ${statusSel}::after{font-variant-numeric:lining-nums!important;font-feature-settings:"lnum" 1,"onum" 0!important}
@font-face{font-family:FolioRU;src:local("Georgia");unicode-range:U+0400-052F}
@font-face{font-family:FolioKO;src:local("AppleMyungjo");unicode-range:U+1100-11FF,U+3130-318F,U+AC00-D7AF}
@font-face{font-family:FolioJP;src:local("HiraMinProN-W3");unicode-range:U+3040-30FF,U+31F0-31FF}
html body, html body :is(div,section,article,ul,ol,li,p,button,select,option,input,textarea,dialog,main,nav,header,footer,h1,h2,h3,h4,h5,h6,span,a,small,em,strong,i,b,table,tr,th,td,caption,dl,dt,dd,form,fieldset,legend,label,aside,time,details,summary,figcaption,mark,bdi,blockquote,q,address,abbr,cite,output,sup,sub,u,s,summary,center,figure,[role=menuitem],[role=option],[role=tooltip],[role=dialog],[data-element-id]):not(${exclude}){
font-family:${stack}!important;letter-spacing:normal!important}
html body :is(input,textarea)::placeholder{font-family:${stack}!important}
html body :is([lang], [lang] *):lang(ja):not(${exclude}){font-family:"${latin}","Hiragino Mincho ProN","Hiragino Mincho Pro",serif!important}
html body :is([lang], [lang] *):lang(ko):not(${exclude}){font-family:"${latin}","AppleMyungjo",serif!important}
html body :is([lang], [lang] *):lang(ru):not(${exclude}){font-family:Georgia,${chinese},serif!important}
html body :is(${msg},${msg} *,[data-element-id="chat-input-textbox"],[data-element-id="sidebar-middle-part"] *):not(${exclude},:lang(ja),:lang(ko),:lang(zh-Hant),:lang(zh-TW),:lang(zh-HK)){-webkit-locale:"zh-Hans"!important}

html body [data-folio-side] > :is(.flex-shrink-0,[data-element-id="chat-avatar-container"],img):not(.folio-local-mark):not(button):has(:is(img,svg)),html body [data-folio-side] > img:first-child{display:none!important}
html body [data-folio-side] > .folio-local-mark{color:${accent}!important;padding:0!important}
html body [data-reader-icon]{--folio-icon-top:${6+(leading-22)/2}px}
html body ${loose}{position:relative!important;padding-left:34px!important}
html body ${loose} > .folio-local-mark{--folio-icon-top:${(leading-22)/2-2}px;color:${accent}!important}
html body [data-folio-panel] [data-folio-glyph][data-folio-glyph]{width:21px!important;height:21px!important;flex-shrink:0!important;background-color:transparent!important;border:0!important;box-shadow:none!important;border-radius:0!important}
html body [data-folio-panel] [data-folio-glyph="original"]{color:#000!important;filter:brightness(0)!important}
html body [data-folio-panel] img[data-folio-glyph="original"]{filter:grayscale(1) brightness(.64) contrast(5)!important;mix-blend-mode:multiply!important}
html body [data-folio-panel] :is(span,div):has(> [data-folio-glyph]:only-child):not(:has(button,input)){background:transparent!important;box-shadow:none!important}
html body [data-activity-message-uuids][data-reader-icon]{position:relative!important}
html body [data-activity-message-uuids] > .folio-local-mark{--folio-icon-top:0px;z-index:4!important}
html body ${selector} > summary[data-folio-title],html body ${statusSel}[data-folio-title]{min-height:24px!important;line-height:1.5!important;margin:0!important;padding-block:0!important}
html body ${selector}[data-element-id]{margin-block:0 8px!important;padding-block:0!important}
html body ${selector}[data-element-id] > div:first-of-type{margin-block:5px 0!important;padding-block:0!important}
html body ${selector} :is(p,h1,h2,h3,h4,blockquote):first-child{margin-top:0!important}
html body ${selector} :is(p,h1,h2,h3,h4,blockquote):last-child{margin-bottom:0!important}
html body ${selector} + :is(p,div){margin-top:0!important}
html body ${aiRow}[data-reader-icon]:has(${selector}[data-folio-nested]){padding-block:0!important}
html body [data-folio-panel][data-folio-panel]{background:${bg}!important;color:${text}!important;border-color:${rule}!important;--brand-color:${accent}!important}
html body [data-folio-panel] :is(div,section,header,ul,li,button,label,a,input,select,span,p,h1,h2,h3):not([role=switch],[role=switch] *,svg *,[data-folio-glyph],.folio-local-mark *){
color:${text}!important;-webkit-text-fill-color:currentColor!important;border-color:${rule}!important}
html body [data-folio-panel] :is(input,select,[class*=bg-gray-],[class*=bg-zinc-]):not([role=switch],[role=switch] *){background-color:${input}!important}
html body [data-folio-panel] :is([aria-selected=true],[aria-pressed=true],button[class*=bg-blue-]):not([role=switch]){background:${bubble}!important}
html body :is([data-folio-panel],[data-element-id="settings-container"],[data-element-id="main-content-area"]) :is(button,label,li,select,[role=option],[role=menuitem],.text-sm,.text-base):not(${exclude},${msg} *,[role=switch],[role=switch] *){font-size:${s.ui}px!important;line-height:1.45!important}
${list} :is([data-element-id="selected-chat-item"],[data-element-id="custom-chat-item"],[data-element-id="chat-folder"]) :is(div,span,a,p),${list} :is([data-element-id="chat-folder"],[data-element-id="selected-chat-item"],[data-element-id="custom-chat-item"]){font-size:${s.dir}px!important;line-height:1.4!important}
${list} :is([data-element-id="chat-date-info"],[data-element-id*="chat-preview"],[data-element-id*="chat-snippet"],.text-xs,.line-clamp-1,time,small):not(svg *),${list} :is(.text-xs,[data-element-id="chat-date-info"]) span{font-size:${s.snippet}px!important;line-height:1.4!important}
${list} [data-element-id="new-chat-button-in-side-bar"][data-element-id],html body [data-element-id="new-chat-button-in-side-bar"]{background:${accent}!important;color:${bg}!important}
${list} [data-element-id="new-chat-button-in-side-bar"] :is(span,svg,div){color:${bg}!important;-webkit-text-fill-color:currentColor!important}
${list} :is([data-element-id="chat-folder"],[data-element-id="chat-folder-item"]) svg:not(button svg),${list} [data-element-id="chat-folder"] svg:first-child{color:${accent}!important}
${list} [data-element-id="chat-folder"] svg [fill]:not([fill=none]){fill:${accent}!important}
html body [role=switch][role=switch]:is([aria-checked],[data-state]):not(${msg} *){background:${side}!important;border:1px solid ${rule}!important;box-shadow:none!important;--tw-ring-color:${rule}!important}
html body [role=switch][role=switch]:is([aria-checked=true],[data-state=checked]):not(${msg} *){background:${accent}!important;border-color:${accent}!important}
html body [role=switch][role=switch]:is([aria-checked],[data-state]) > :is(span,div):not(.sr-only){background-color:${muted}!important}
html body [role=switch][role=switch]:is([aria-checked=true],[data-state=checked]) > :is(span,div):not(.sr-only){background-color:${bg}!important}
html body ${selector} > summary[data-folio-title],html body ${statusSel}[data-folio-title]{font-size:${s.statusSize}px!important;line-height:1.6!important}
html body ${selector}[data-folio-nested] > summary,html body ${selector}[data-folio-closed]{display:none!important}
html body ${selector} > div:first-of-type{border-inline-start:2px solid ${accent}!important;padding-inline-start:13px!important;margin:5px 0 0!important}
html body ${selector} :is(p,div,li,blockquote,h1,h2,h3,h4,span,em,strong,i,b):not(summary *,pre *,code *){font-size:${s.think}px!important;line-height:1.7!important;color:${text}!important}

html body ${msg} :is(p,span,div,li,em,i,b,strong,blockquote,td,th,[lang|=ru]):not(pre,pre *,code,code *,button *,svg *,math *,.katex *,.folio-local-mark,.folio-local-mark *),
html body ${selector} :is(summary,div,p,li,ul,ol,blockquote,.prose,span,em,strong,h1,h2,h3,h4):not(pre *,code *,svg *),
html body ${statusSel}[data-folio-title],html body ${statusSel}[data-folio-title]::after,html body ${selector} > summary[data-folio-title]::after{
-webkit-text-stroke:var(--folio-weight) currentColor!important}
html body,html body :is(div,section,article,ul,ol,li,p,button,select,option,input,textarea,dialog,main,nav,header,footer,h1,h2,h3,h4,h5,h6,span,a,small,em,strong,i,b,table,tr,th,td,caption,dl,dt,dd,form,fieldset,legend,label,aside,time,details,summary,figcaption,mark,bdi,blockquote,q,address,abbr,cite,output,sup,sub,u,s,center,figure,[data-element-id]):not(${exclude},[data-folio-glyph],.folio-local-mark,.folio-local-mark *,[role=switch] *),
html body :is(input,textarea)::placeholder{-webkit-text-stroke:var(--folio-weight) currentColor!important}
html body :is(${exclude},.folio-local-mark,.folio-local-mark *,[data-folio-glyph],[data-folio-glyph] *){-webkit-text-stroke:0!important}
html body ${actionBar}${actionBar}{
 background:${input}!important;color:${text}!important;border:1px solid ${rule}!important;border-radius:15px!important;
 padding:2px 6px!important;box-shadow:0 3px 12px rgba(28,18,12,.065)!important;align-items:center!important;max-width:calc(100vw - 28px)}
html body ${actionBar} :is(time,span){color:${muted}!important;font-size:14px!important}
html body ${actionBar} button,html body ${endPart} [data-element-id=chat-input-actions] button{background:transparent!important;color:${text}!important;min-width:38px;min-height:40px;border:0!important;box-shadow:none!important}
html body ${actionBar} button svg,html body ${endPart} [data-element-id=chat-input-actions] button svg{color:inherit!important;width:19px!important;height:19px!important}
html body ${actionBar} button:active,html body ${endPart} [data-element-id=chat-input-actions] button:active{color:${accent}!important}
html body ${endPart} :is(${pickerBtn},${toolsBtn}){display:inline-flex!important;align-items:center!important;gap:7px!important;padding:4px 6px!important;min-height:42px;background:transparent!important;box-shadow:none!important}
html body ${endPart} :is(${pickerBtn},${toolsBtn}) > svg:last-child{color:${muted}!important;width:15px!important;height:15px!important}
html body ${endPart} ${pickerBtn}[data-folio-provider] > :is(img,svg,span,div):first-child{display:none!important}
html body ${endPart} ${pickerBtn}[data-folio-provider]::before{content:"";display:block;width:24px;height:24px;flex:none;background:${accent};-webkit-mask:var(--folio-provider) center/contain no-repeat;mask:var(--folio-provider) center/contain no-repeat}
${chosenArt().map((url,i)=>!url?'':'html body '+pickerBtn+'[data-folio-provider="'+['claude','gpt','gemini'][i]+'"]{--folio-provider:url("'+url+'")}').join('')}
html body ${endPart} [data-folio-icons]{display:inline-flex!important;gap:8px!important;align-items:center!important;flex-wrap:nowrap!important}
html body ${endPart} [data-folio-icons] > [data-folio-unit]{display:inline-grid!important;place-items:center!important;margin:0!important;background:transparent!important;box-shadow:none!important;border:none!important;width:19px!important;height:19px!important;padding:0!important;border-radius:0!important;flex:none!important}
html body ${endPart} [data-folio-unit] :is(img,svg){width:19px!important;height:19px!important;box-shadow:none!important;border:0!important}
html body ${endPart} [data-folio-icons] > [data-folio-unit=hide]{display:none!important}
html body ${endPart} [data-folio-icons]:not([data-folio-icons=""])::after{content:attr(data-folio-icons)}
html body ${endPart} [data-folio-counter]{font-size:0!important}
html body ${endPart} [data-folio-counter]::after{content:attr(data-folio-counter);font-size:15px}
html body ${endPart} ${toolsBtn},html body ${endPart} ${toolsBtn} span{font-variant-numeric:lining-nums!important;line-height:20px!important;font-size:15px;color:${muted}!important}
html body ${endPart} :is([data-element-id="send-button"],[data-element-id*="regenerate"][data-element-id$="button"],button[aria-label*="regenerate" i],button[title*="regenerate" i],button[aria-label*="重新生成"],button[class*="bg-blue-"]):not(${popup} *){
 background:${accent}!important;color:${bg}!important;border-radius:13px!important;box-shadow:none!important;min-height:40px;min-width:40px}
html body ${endPart} :is([data-element-id="send-button"],[data-element-id*="regenerate"],button[aria-label*="regenerate" i],button[class*="bg-blue-"]) svg{color:${bg}!important}
html body ${endPart} [data-element-id=chat-input-textbox-container][data-element-id]{
 background:${input}!important;border-radius:19px!important;border:1px solid ${rule}!important;box-shadow:none!important;background-image:none!important}
html body ${endPart} [data-element-id=chat-input-textbox-container] :is([data-element-id=chat-input-textbox],[data-element-id=chat-input-actions],div:has(>textarea),textarea):not(${popup} *){background:transparent!important;box-shadow:none!important;border:0!important;border-radius:0!important}
html body ${endPart} [data-element-id=chat-input-textbox-container]:focus-within{border-color:${accent}!important}
html body ${endPart} [data-element-id=chat-input-textbox]{padding:13px 15px 7px!important;line-height:1.5!important;caret-color:${muted}!important}
html body ${endPart} [data-element-id=chat-input-textbox]::placeholder,html body ${endPart} [data-element-id=chat-input-textbox] [data-placeholder],html body ${endPart} [data-element-id=chat-input-textbox][data-placeholder]:empty::before{
 color:${muted}!important;-webkit-text-fill-color:${muted}!important;opacity:.82!important;font-weight:400!important;-webkit-text-stroke:0!important;font-size:16px!important}
html body ${endPart} [data-element-id=chat-input-actions]{display:flex;align-items:center!important;gap:4px!important;padding:0 7px 5px!important;background-image:none!important}
html body ${endPart} [data-element-id=chat-input-actions] :is([class*=gradient],[class*=fade],[class*=pointer-events-none]):not(${popup} *){background:none!important}
html body ${endPart} [data-element-id=chat-input-actions]::after,html body ${endPart} [data-element-id=chat-input-actions]::before{background:none!important}
html body ${popup}${popup}:not([data-folio-panel]){background:${input}!important;color:${text}!important}
html body ${popup}${popup}{background-image:none!important;border-color:${rule}!important;--tw-ring-color:${rule}!important;color-scheme:${dark?'dark':'light'};isolation:isolate}
html body ${popup}:is([role=menu],[role=listbox],[data-folio-popup],[data-element-id$="-menu"]){border:1px solid ${rule}!important;border-radius:17px!important;box-shadow:0 7px 28px rgba(25,18,10,.14)!important}
html body ${popup} :is(label,span,p,h1,h2,h3,li,button,[role=menuitem],[role=option]):not([role=switch],[role=switch] *,[class*=text-red],[class*=bg-red],[class*=bg-red] *,[data-folio-glyph],svg *){color:${text}!important;-webkit-text-fill-color:currentColor!important}
html body ${popup} :is(header,footer,[class*=sticky]):not([role=switch]){background:${input}!important}
html body ${popup} :is(input:not([type=checkbox],[type=radio],[type=range]),select,textarea){background:${side}!important;border-color:${rule}!important;color:${text}!important}
html body ${popup} :is([aria-selected=true],[role=menuitem]:active,[role=option]:active,[data-focus]):not([role=switch]){background:${bubble}!important}
html body [data-folio-panel] [data-folio-glyph="square"][data-folio-glyph][data-folio-glyph]{
 content:normal!important;background:${dark?text:'#000'}!important;color:transparent!important;clip-path:inset(31%)!important;filter:none!important;object-position:80px 80px!important;overflow:hidden!important}
html body [data-folio-panel] [data-folio-glyph="square"] > *{visibility:hidden!important}
html body [data-folio-panel] [data-folio-glyph="original"][data-folio-glyph]{filter:${dark?'brightness(0) invert(.9)':'brightness(0)'}!important}
html body [data-folio-panel] img[data-folio-glyph="original"][data-folio-glyph]{filter:${dark?'grayscale(1) brightness(.64) contrast(5) invert(1)':'grayscale(1) brightness(.64) contrast(5)'}!important;mix-blend-mode:${dark?'screen':'multiply'}!important}
html body [data-folio-panel][data-folio-panel] :is(header,footer,[class*=sticky]){background:${bg}!important}
html body ${endPart} [data-element-id=chat-input-textbox-container] :is([class*=bg-white],[class*=bg-gray],[class*=bg-slate],[class*=gradient]):not(${popup},${popup} *,button,[role=switch]){background:transparent!important;box-shadow:none!important}
html body ${endPart} [data-element-id=chat-input-actions] button:is([data-element-id="send-button"],[data-element-id*="regenerate"]){background:${accent}!important;color:${bg}!important}
html body ${endPart} [data-element-id=chat-input-actions] button:is([data-element-id="send-button"],[data-element-id*="regenerate"]) svg{color:${bg}!important}
html body ${endPart} ${toolsBtn} [data-folio-counter][data-folio-counter]{font-size:0!important}
html body ${popup}${popup} :is(.bg-white,.bg-gray-50,.bg-gray-100,.bg-slate-50,.bg-slate-100):not([role=switch],[role=switch] *,[data-folio-glyph],button[aria-selected=true],input){background-color:${input}!important}
html body ${popup}${popup} :is(button.bg-white,button.bg-gray-50):not([role=switch],button[aria-selected=true]){color:${text}!important}
html body [data-folio-tool-icon=rings],html body [data-folio-mcp=rings]{--folio-mcp-art:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMS42IiBmaWxsPSJub25lIj48Y2lyY2xlIGN4PSI4LjI1IiBjeT0iMTMuOSIgcj0iNi4yIi8+PGNpcmNsZSBjeD0iMTUuNzUiIGN5PSIxMC4xIiByPSI2LjIiLz48L3N2Zz4=")}
html body [data-folio-tool-icon=brain],html body [data-folio-mcp=brain]{--folio-mcp-art:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMiAxLjE5YTEwLjgxIDEwLjgxIDAgMCAwIDAgMjEuNjJaIi8+PHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iLjg2IiBkPSJNMTIgMS42MmExMC4zOCAxMC4zOCAwIDAgMSAwIDIwLjc2Ii8+PHBhdGggc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iLjc4IiBkPSJNMTEuOSAxMkgyMi41Ii8+PC9zdmc+")}
html body [data-folio-tool-icon=fridge],html body [data-folio-mcp=fridge]{--folio-mcp-art:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48ZyBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIxLjIyIj48cmVjdCB4PSI1IiB5PSIxLjYiIHdpZHRoPSIxNCIgaGVpZ2h0PSIyMC44IiByeD0iMy43NSIvPjxwYXRoIGQ9Ik01IDkuMzVoMTRNOC4xIDUuNXYxLjY1bTAgNi4xdjMuOSIvPjwvZz48L3N2Zz4=")}

html body [data-folio-mcp][data-folio-mcp]:is([data-folio-mcp],#folio-mcp-icon){
 width:22px!important;height:22px!important;display:inline-block!important;flex:none!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;object-position:70px 70px!important;filter:none!important;overflow:hidden!important;opacity:1!important;
 background:${text}!important;-webkit-mask:var(--folio-mcp-art) center/contain no-repeat!important;mask:var(--folio-mcp-art) center/contain no-repeat!important;font-size:0!important}
html body [data-folio-unit=show][data-folio-mcp]:is([data-folio-unit],#folio-mcp-icon){width:18px!important;height:18px!important}
html body [data-folio-mcp] > *{visibility:hidden!important}
@keyframes folioInkDots{
 0%,100%{background-size:5px 5px,3px 3px,3px 3px}
 33%{background-size:3px 3px,5px 5px,3px 3px}
 66%{background-size:3px 3px,3px 3px,5px 5px}}
@media(prefers-reduced-motion:no-preference){
html body :is(${statusSel},${selector} > summary)[data-folio-title][data-folio-busy=true]::after{content:attr(data-folio-word)!important;order:1!important}
html body :is(${statusSel},${selector} > summary)[data-folio-title][data-folio-busy=true]::before{content:""!important;display:block;flex:none;order:2!important;align-self:center;width:21px;height:7px;margin:0 0 0 -3px;transform:translateY(.19em);color:inherit!important;--dot:radial-gradient(circle closest-side,currentColor 76%,transparent 100%);background-image:var(--dot),var(--dot),var(--dot);background-position:8% 50%,50% 50%,92% 50%;background-repeat:no-repeat;animation:folioInkDots 1.45s ease-in-out infinite;}
html body :is(${statusSel},${selector} > summary)[data-folio-title][data-folio-busy=true] > :is(svg,span:nth-child(2)){order:3!important}
}
html body:is(body,#folio-status):is(body,#folio-plugin-list) :is([data-folio-plugins],[data-element-id=plugins-nav-menu],[data-element-id=plugins-nav-plugin-menu-item],[data-element-id=plugins-list-item],[data-element-id=plugins-user-settings-item],[data-element-id=mcp-tools-item],[data-element-id=manage-plugins-row],[data-plugin-id],[data-mcp-id],[data-mcp-name],[data-element-id*=plugin-item],[data-element-id*=mcp-item],[data-element-id=plugins-dialog]) :is(span,i,div):not([role=switch],[role=switch] *,[data-folio-glyph],[data-folio-mcp],:has(*)):empty:is([data-status="offline" i],[aria-label="offline" i],[title="offline" i],[data-status="disconnected" i],[aria-label="disconnected" i],[title="disconnected" i],.rounded-full:is([class~="w-2"],[class~="w-1.5"],[class~="w-2.5"],[class~="size-2"],[class~="size-1.5"],[class~="size-2.5"],[class~="w-2.0"]):not([data-status],[aria-label="Offline" i],[aria-label="Disconnected" i]):is([class*="bg-gray-"],[class*="bg-slate-"],[class*="bg-zinc-"],[class*="bg-neutral-"])){width:9px!important;height:9px!important;min-width:9px!important;flex:none!important;border-radius:50%!important;display:inline-block!important;box-sizing:border-box!important;opacity:1!important;background:transparent!important;box-shadow:none!important;border:1.5px solid ${muted}!important;}
html body:is(body,#folio-status):is(body,#folio-plugin-list) :is([data-folio-plugins],[data-element-id=plugins-nav-menu],[data-element-id=plugins-nav-plugin-menu-item],[data-element-id=plugins-list-item],[data-element-id=plugins-user-settings-item],[data-element-id=mcp-tools-item],[data-element-id=manage-plugins-row],[data-plugin-id],[data-mcp-id],[data-mcp-name],[data-element-id*=plugin-item],[data-element-id*=mcp-item],[data-element-id=plugins-dialog]) :is(span,i,div):not([role=switch],[role=switch] *,[data-folio-glyph],[data-folio-mcp],:has(*)):empty:is([data-status="online" i],[aria-label="online" i],[title="online" i],[data-status="connected" i],[aria-label="connected" i],[title="connected" i],.rounded-full:is([class~="w-2"],[class~="w-1.5"],[class~="w-2.5"],[class~="size-2"],[class~="size-1.5"],[class~="size-2.5"],[class~="w-2.0"]):not([data-status],[aria-label="Offline" i],[aria-label="Disconnected" i]):is([class*="bg-green-"],[class*="bg-emerald-"])){width:9px!important;height:9px!important;min-width:9px!important;flex:none!important;border-radius:50%!important;display:inline-block!important;box-sizing:border-box!important;opacity:1!important;background:${dark?'#77D79B':'#348759'}!important;box-shadow:0 0 0 3px #69D69523,0 0 10px 2px #57D98B66!important;border:0!important;}

html body :is(${msg},${msg} p,${msg} li,${msg} span,${aiRow}):not(button *,pre *,code *,[role=button] *){transition:none!important}
html body ${msg} :is(p,li,blockquote):not(pre *,code *){animation:none!important}
html body :is([data-folio-detail],#folio-chat-drawer){--brand-color:${accent}!important;background:${bg}!important;color:${text}!important;color-scheme:${dark?'dark':'light'};border-color:${rule}!important;box-shadow:-4px 0 24px rgba(20,16,14,.06)!important}
html body :is([data-folio-detail],#folio-chat-drawer) :is(div,section,header,footer,article,nav,ul,li,main,aside,table,td,th,[role=tabpanel]):not([role=switch],[role=switch] *,[role=progressbar],[role=progressbar] *,[class*=bg-red],[class*=bg-green],[class*=bg-blue],svg *,[data-folio-glyph]){background-color:${bg}!important;color:${text}!important;border-color:${rule}!important}
html body :is([data-folio-detail],#folio-chat-drawer) :is(button,span,label,p,a,h1,h2,h3,h4,time,dt,dd):not([role=switch],[role=switch] *,svg *,[class*=red-],[class*=red-] *){color:${text}!important;-webkit-text-fill-color:currentColor!important;border-color:${rule}!important}
html body :is([data-folio-detail],#folio-chat-drawer) :is(button,a,[role=button]):not([role=switch],[class*=red-]){background:transparent!important;box-shadow:none!important;line-height:1.45!important}
html body :is([data-folio-detail],#folio-chat-drawer) :is(.grid[class*=grid-cols-2],dl.grid){gap:10px!important;grid-template-columns:repeat(2,minmax(0,1fr))!important}
html body :is([data-folio-detail],#folio-chat-drawer) :is(.grid[class*=grid-cols-2],dl.grid)>:is(div,section,article):not([role=switch]){background:${side}!important;border:1px solid ${rule}!important;border-radius:15px!important;padding:13px!important;min-width:0;overflow-wrap:anywhere}
html body :is([data-folio-detail],#folio-chat-drawer) :is(.grid[class*=grid-cols-2],dl.grid)>div>div{background:transparent!important}
html body :is([data-folio-detail],#folio-chat-drawer) :is([class*=text-gray-4],[class*=text-gray-5],[class*=text-slate-4],[class*=text-slate-5],dt,small):not([role=switch]){color:${muted}!important}
html body :is([data-folio-detail],#folio-chat-drawer) :is(input:not([type=checkbox],[type=range],[type=radio]),select,textarea){background:${input}!important;color:${text}!important;border:1px solid ${rule}!important;border-radius:12px!important;accent-color:${accent}!important}
html body :is([data-folio-detail],#folio-chat-drawer) :is(button,a,span,[role=button])[class*=text-blue]:not([role=switch]){color:${muted}!important}
html body :is([data-folio-detail],#folio-chat-drawer) :is(button,[role=button]):is([aria-pressed=true],[aria-selected=true],[class*=bg-gray-9],[class*=bg-slate-9],[class*=bg-black],[class*=bg-blue-],[class*=bg-gray-2]):not([role=switch]){background:${bubble}!important;color:${text}!important;border-color:${accent}!important}
html body :is([data-folio-detail],#folio-chat-drawer) :is(button,[role=button])[class*=rounded-full]:not([role=switch],[aria-pressed=true],[aria-selected=true],[class*=bg-gray-9],[class*=bg-slate-9],[class*=bg-black],[class*=bg-blue-]){background:${side}!important;color:${muted}!important}
html body [data-folio-detail] :is(input[type=checkbox],input[type=radio],input[type=range]){accent-color:${accent}!important}
html body [data-folio-detail] input[type=range]{-webkit-appearance:none;appearance:none;min-height:32px;background:transparent!important}
html body [data-folio-detail] input[type=range]::-webkit-slider-runnable-track{height:5px;border-radius:8px;background:${rule}}
html body [data-folio-detail] input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;border-radius:50%;width:19px;height:19px;margin-top:-7px;background:${accent};border:2px solid ${bg};box-shadow:0 0 0 1px ${accent}}
html body [data-folio-detail] :is(input,textarea)::placeholder{color:${muted}!important;-webkit-text-fill-color:${muted}!important;opacity:.85}
html body [data-folio-detail] [role=tabpanel] button[aria-pressed]{border-radius:10px}
html body :is([data-folio-detail],#folio-chat-drawer) [data-folio-tabs]{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));width:100%;gap:2px!important;border:0!important;align-items:center}
html body :is([data-folio-detail],#folio-chat-drawer) [data-folio-tabs] > li{display:block!important;min-width:0}
html body :is([data-folio-detail],#folio-chat-drawer) [data-folio-tabs] :is(button,a,[role=tab],[role=button],.cursor-pointer):not([role=switch]){
 display:flex!important;justify-content:center!important;align-items:center!important;width:100%!important;min-height:40px;padding:7px 0!important;font-size:clamp(13px,3.8vw,16px)!important;white-space:nowrap;color:${muted}!important;border:0!important;border-radius:11px!important;background:transparent!important}
html body :is([data-folio-detail],#folio-chat-drawer) [data-folio-tabs] button span{font-size:inherit!important;color:inherit!important;font-weight:400!important}
html body :is([data-folio-detail],#folio-chat-drawer) [data-folio-tabs] :is(button,a,[role=tab],[role=button],.cursor-pointer):is([aria-selected=true],[data-state=active],[class~="text-blue-600"],[class~="border-blue-600"],[aria-current=page]):not([role=switch]){background:${bubble}!important;color:${text}!important;border:0!important;box-shadow:inset 0 -2px ${accent}!important}
html body :is([data-folio-detail],#folio-chat-drawer) [data-element-id="chat-info-close-button"]{background:transparent!important}
html body :is([data-folio-detail],#folio-chat-drawer) .flex:has(>div>.rounded-full[style*="conic-gradient"]){column-gap:6px!important;row-gap:2px!important}
html body :is([data-folio-detail],#folio-chat-drawer) .rounded-full[style*="conic-gradient"]:empty{display:none!important}
html body :is([data-folio-detail],#folio-chat-drawer) [data-element-id^="chat-info-"][data-element-id$="-toggle"]{min-height:42px!important;gap:12px!important}
html body :is([data-folio-detail],#folio-chat-drawer) [role=switch][aria-checked]{display:inline-flex!important;align-items:center!important;justify-content:flex-start!important;flex:0 0 42px!important;width:42px!important;height:25px!important;min-height:25px!important;background:${side}!important;border:1px solid ${muted}!important;border-radius:20px!important;padding:3px!important;box-shadow:none!important}
html body :is([data-folio-detail],#folio-chat-drawer) [role=switch][aria-checked=true]{background:${accent}!important;border-color:${accent}!important}
html body :is([data-folio-detail],#folio-chat-drawer) [role=switch][aria-checked] > :is(span,div):not(.sr-only){border-radius:50%!important;width:17px!important;height:17px!important;background:${muted}!important;transform:translateX(0)!important;box-shadow:none!important}
html body :is([data-folio-detail],#folio-chat-drawer) [role=switch][aria-checked=true] > :is(span,div):not(.sr-only){background:${bg}!important;transform:translateX(17px)!important}
html body [data-element-id=chat-space-end-part] > [role=presentation]:has([data-element-id=input-row]){background:${input}!important;box-shadow:none!important;border:1px solid ${rule}!important;border-radius:19px!important}
html body [data-element-id=chat-space-end-part] [data-element-id=input-row] :is([data-element-id=chat-input-textbox-container],[data-element-id=chat-input-textbox],[data-element-id=chat-input-actions],.scroll-indicator-gradient){background:transparent!important;box-shadow:none!important;border:0!important;border-radius:0!important;mask:none!important;-webkit-mask:none!important}
html body [data-element-id=chat-space-end-part] .scroll-indicator-gradient::after,html body [data-element-id=chat-space-end-part] .scroll-indicator-gradient::before{background:none!important}
html body [data-element-id=regenerate-button][data-element-id]{background:${accent}!important;color:${bg}!important;border-radius:13px!important;box-shadow:none!important}
html body [data-element-id=regenerate-button] :is(svg,span){color:${bg}!important;background:transparent!important}
html body [data-element-id=plugins-nav-menu-button] [data-element-id=enabled-plugin-icon]:not([data-folio-mcp]){border:0!important;box-shadow:none!important;background:none!important;margin:0!important;padding:0!important;border-radius:0!important;color:${text}!important}
html body [data-element-id=plugins-nav-menu-button] [data-element=enabled-plugins-indicator]{align-items:center!important;gap:7px!important;color:${muted}!important}
html body:is(body,#folio-layer) :is([data-headlessui-portal],[data-radix-portal],[data-radix-popper-content-wrapper],:is([role=dialog],[role=alertdialog]):has([id^="headlessui-dialog-panel"],[data-headlessui-dialog-panel])):not([id^="headlessui-dialog-panel"],[role=menu]){background:transparent!important;box-shadow:none!important;border:0!important}
html body :is([id^="headlessui-dialog-panel"],[data-headlessui-dialog-panel],[data-radix-menu-content],[data-folio-popup],[role=menu],[role=listbox]):not([data-folio-panel]){background:${input}!important;color:${text}!important}
html body :is([data-headlessui-portal],[role=dialog],[data-radix-portal]) :is([id^=headlessui-dialog-backdrop],[data-headlessui-dialog-backdrop],[data-radix-dialog-overlay],.fixed.inset-0[aria-hidden=true]){background:rgba(25,19,15,.28)!important}
${providerStyles(chosenArt(),ink)}
${tool}{--call-color:${accent};background:${input}!important;color:${text}!important;border:1px solid ${rule}!important;border-radius:13px!important;box-shadow:none!important;margin:7px 0!important;max-width:100%;min-width:0;box-sizing:border-box;overflow-wrap:anywhere;padding:0 12px!important}
${tool}:is([data-status=error],[data-status=failed],[data-state=error]){--call-color:${dark?'#F3A69A':'#A34536'};border-color:var(--call-color)!important}
${tool} > :is(summary,button[aria-expanded],[data-element-id$="-header"]){cursor:pointer;min-height:42px;box-sizing:border-box;padding:10px 0!important;background:transparent!important;color:${text}!important;font-size:16px!important;line-height:1.45!important}
${tool} > summary::marker{color:var(--call-color)}
${tool} > summary::-webkit-details-marker{color:var(--call-color)}
${tool} :is([role=status],[data-element-id$="-status"],time){font-size:14px!important;line-height:1.5!important;color:${muted}!important;font-style:normal!important}
${tool} [role=status]::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--call-color);margin-right:6px;vertical-align:2px}
${tool}:is([aria-busy=true],[data-status=running],[data-status=pending]) [role=status]::before{background:transparent;box-shadow:inset 0 0 0 1.5px var(--call-color)}
${tool} > :is(div,section,p):not([hidden]){color:${text}!important;font-size:15px!important;line-height:1.55!important;margin-block:6px 10px!important}
${tool} pre{background:${side}!important;border:1px solid ${rule}!important;border-radius:9px!important;color:${text}!important;padding:10px!important;overflow:auto;max-width:100%;box-sizing:border-box;margin:8px 0 12px!important}
${tool} :is(pre,code){font:14px/1.55 ui-monospace,Menlo,monospace!important;-webkit-text-stroke:0!important}
${tool} :is([role=alert],[data-element-id$="-error"]){color:${dark?'#F3A69A':'#A34536'}!important}
html body:is(body,#folio-choice):is(body,#folio-size) [data-folio-mcp=brain]{mask-size:84% 84%!important;-webkit-mask-size:84% 84%!important}
html body:is(body,#folio-choice):is(body,#folio-size) [data-folio-mcp=square]{--folio-mcp-art:linear-gradient(currentColor,currentColor);mask-size:44% 44%!important;-webkit-mask-size:44% 44%!important}
html body:is(body,#folio-chrome):is(body,#folio-fix) :is([data-element-id=chat-info-close-button],[data-element-id=close-modal-button],:is([role=dialog],dialog,[data-folio-panel]) button:is([aria-label="Close" i],[aria-label="关闭"],[data-element-id$="-close-button"]):has(svg:only-child)){
background:transparent!important;color:${muted}!important;border:none!important;box-shadow:none!important;padding:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;width:36px!important;height:36px!important;flex:none!important;border-radius:50%!important}
html body:is(body,#folio-chrome) :is([data-element-id=chat-info-close-button],[data-element-id=close-modal-button]) svg{width:18px!important;height:18px!important;color:${muted}!important;background:none!important}
html body:is(body,#folio-chrome) [data-element-id=chat-info-panel] .flex:has(>p+div>div.rounded-full){gap:4px!important;justify-content:flex-start!important}
html body:is(body,#folio-chrome) [data-element-id=chat-info-panel] p+div.flex:has(>div.rounded-full){padding:0!important;margin:0!important;width:auto!important;gap:4px!important}
html body:is(body,#folio-chrome) [data-element-id=chat-info-panel] p+div.flex>div.rounded-full:is(.w-4,[style*="gradient"]){display:none!important}
html body:is(body,#folio-chrome):is(body,#folio-fix) :is([data-element-id=message-assistant-avatar-button],[data-element-id=chat-avatar-container]:has([data-element-id=message-assistant-avatar-button]),.rounded-full:has(> :is(div,span)[class*="#c49d7f"]:only-child),.rounded-full:has(>img[src*="/anthropic"]:only-child),.rounded-full:has(>img[src*="/claude"]:only-child)):not([data-agent-id] *,[data-character-id] *,[data-element-id=message-user-avatar-button] *){background:transparent!important;border-color:transparent!important;box-shadow:none!important}
${historyTool}{border:1px solid ${rule}!important;background:${input}!important;border-radius:12px!important;padding:7px 11px!important;color:${text}!important;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere;box-shadow:none!important}
${historyTool}[data-element-id=tool-use-error-button]{color:${dark?'#F3A69A':'#A34536'}!important;border-color:currentColor!important}
${historyTool} :is(span,summary,button,[class*=bg-gray],[class*=bg-slate]):not([role=alert],pre *,code *){color:inherit!important;background-color:transparent!important;font-size:15px!important;line-height:1.5!important}
${callModal}:not(:has([id^=headlessui-dialog-panel])),${callModal} [id^=headlessui-dialog-panel]{background:${input}!important;color:${text}!important}
${callModal} :is(pre,code),${historyTool} pre{background:${side}!important;color:${text}!important;font:14px/1.55 ui-monospace,Menlo,monospace!important;overflow:auto;max-width:100%;-webkit-text-stroke:0!important}
${callModal} :is(button,h2,h3,label){color:${text}!important}
html body:is(body,#folio-ui):is(body,#folio-history) [data-folio-brief]{background:${input}!important;border:1px solid ${rule}!important;border-radius:12px!important;box-sizing:border-box;max-width:100%;min-height:42px;padding:7px 10px!important;gap:8px!important;margin-block:5px}
html body:is(body,#folio-ui):is(body,#folio-history) [data-folio-brief] :is(.truncate,span,button,[data-element-id=tool-use-details-button]){font-size:15px!important;line-height:1.45!important;color:${text}!important;font-style:normal!important;border:0!important;background:transparent!important;padding:0!important}
html body:is(body,#folio-ui):is(body,#folio-history) [data-folio-brief] > .w-5{background-color:transparent!important;box-shadow:none!important}
html body:is(body,#folio-ui):is(body,#folio-history) [data-folio-brief] [data-element-id=tool-use-details-button]{color:${muted}!important;text-decoration:underline;text-underline-offset:3px}
html body:is(body,#folio-ui):is(body,#folio-history) :is([data-folio-brief],[data-folio-io]) [data-folio-tool-icon][data-folio-tool-icon]{background:${accent}!important;width:20px!important;height:20px!important;display:inline-block!important;flex:none!important;mask:var(--folio-mcp-art) center/contain no-repeat!important;-webkit-mask:var(--folio-mcp-art) center/contain no-repeat!important}
html body [data-folio-tool-icon=square]{--folio-mcp-art:linear-gradient(currentColor,currentColor)}
html body [data-folio-tool-icon] > *{visibility:hidden!important}
html body:is(body,#folio-ui):is(body,#folio-history):is(body,#folio-size) [data-folio-tool-icon=brain]{-webkit-mask-size:84%!important;mask-size:84%!important}
html body:is(body,#folio-ui):is(body,#folio-history):is(body,#folio-size) [data-folio-tool-icon=square]{-webkit-mask-size:44%!important;mask-size:44%!important}
html body:is(body,#folio-ui):is(body,#folio-history) [data-folio-io] > :is(.border,.rounded-xl){background:${input}!important;border:1px solid ${rule}!important;border-radius:13px!important;overflow:hidden}
html body:is(body,#folio-ui):is(body,#folio-history) [data-folio-io] :is(.border-b,.border-b button){background:${side}!important;border-color:${rule}!important;color:${text}!important}
html body:is(body,#folio-ui):is(body,#folio-history) [data-folio-io] :is(.break-all,.tabular-nums,.text-slate-500){color:${muted}!important}
html body:is(body,#folio-ui):is(body,#folio-history) :is([data-folio-tool-window],[data-element-id=chat-tool-call-detail-dialog],[data-element-id=simple-chat-tool-call-dialog]) button:is(.bg-slate-900,.bg-gray-900,.bg-black,[data-element-id=close-modal-button]):not(:has(svg),[role=switch],[class*=red-]){
background:${text}!important;color:${bg}!important;-webkit-text-fill-color:${bg}!important;box-shadow:none!important;border:none!important;border-radius:12px!important;min-width:76px!important;min-height:40px!important;padding:8px 16px!important;width:auto!important}
html body:is(body,#folio-ui):is(body,#folio-history) [data-folio-tool-window] button:not([data-element-id*="copy"]):not(:has(svg),[role=switch],[class*=red-]){background:${text}!important;color:${bg}!important;-webkit-text-fill-color:${bg}!important;border-radius:12px!important}
html body:is(body,#folio-ui):is(body,#folio-history) [data-folio-tool-window] button:not(:has(svg)) span{color:inherit!important;-webkit-text-fill-color:inherit!important}
html body:is(body,#folio-send):is(body,#folio-arrow) button:is([data-element-id=send-button],[data-element-id=simple-chat-send-button]):not(:has(.tabular-nums),[aria-busy=true],[aria-label*="stop" i],[aria-label*="停止"],:has([role=progressbar])){position:relative!important;min-width:44px!important;min-height:44px!important;width:44px!important;height:44px!important;padding:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;background:transparent!important;color:${accent}!important;border:none!important;box-shadow:none!important;font-size:0!important}
html body:is(body,#folio-send):is(body,#folio-arrow) button:is([data-element-id=send-button],[data-element-id=simple-chat-send-button]):not(:has(.tabular-nums),[aria-busy=true],[aria-label*="stop" i],[aria-label*="停止"],:has([role=progressbar])) > *{position:absolute!important;clip-path:inset(50%)!important;pointer-events:none!important}
html body:is(body,#folio-send):is(body,#folio-arrow) button:is([data-element-id=send-button],[data-element-id=simple-chat-send-button]):not(:has(.tabular-nums),[aria-busy=true],[aria-label*="stop" i],[aria-label*="停止"],:has([role=progressbar]))::after{content:"";display:block;width:26px;height:26px;background:${accent};mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M2.6 10.4 21 3l-6.6 18-3.7-7.8-8.1-2.8ZM10.7 13.2 21 3' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat}
html body [data-folio-tool-icon]{overflow:hidden!important}
html body ::selection{background:${bubble}!important;color:${text}!important}
html body :is(input,textarea,[contenteditable=true]){caret-color:${accent}}
html body :is(button,a,input,select):focus-visible{outline-color:${accent}!important}
html body :is([data-element-id=custom-chat-item],[data-element-id=selected-chat-item],[data-element-id=sidebar-chat-item]):is(*,#fc) :is(.text-xs,.line-clamp-1,[data-element-id*=chat-preview],[data-element-id*=chat-snippet]){font-size:${s.snippet}px!important;color:color-mix(in srgb,${text} 68%,${side})!important;-webkit-text-fill-color:currentColor!important}
html body :is([data-element-id=custom-chat-item],[data-element-id=selected-chat-item],[data-element-id=sidebar-chat-item]):is(*,#fc) :is(.text-xs,.line-clamp-1,[data-element-id*=chat-preview],[data-element-id*=chat-snippet]) :is(div,span,p){font-size:inherit!important;color:inherit!important;-webkit-text-fill-color:currentColor!important}
html body:is(body,#fc):is(body,#time) :is([data-element-id=chat-date-info],[data-element-id=sidebar-chat-item] time){font-size:12px!important;color:color-mix(in srgb,${text} 55%,${side})!important;-webkit-text-fill-color:currentColor!important}
html body:is(body,#fc) [data-folio-inline] :is(em,strong,s,code){font-size:inherit!important;color:inherit!important}
html body:is(body,#fc) [data-folio-inline] strong{font-weight:700!important}html body:is(body,#fc) [data-folio-inline] em{font-style:italic!important}
html body:is(body,#fc) [data-folio-inline] code{font-family:ui-monospace,monospace!important;background:${side}!important;padding:0 .2em;border-radius:4px}
html body:is(body,#fc):is(body,#select) :is([data-element-id=response-block],[data-element-id=custom-chat-item]):has(:is([data-element-id=response-select-panel],[data-element-id=chat-item-select-panel])){background:${side}!important;border-radius:14px!important}
html body:is(body,#fc):is(body,#select) :is([data-element-id=response-block],[data-element-id=custom-chat-item]):has(:is([data-element-id=response-select-panel],[data-element-id=chat-item-select-panel]) :is(:checked,[aria-checked=true],[data-state=checked],.bg-blue-600)){background:${bubble}!important;box-shadow:inset 3px 0 ${accent}!important}
html body:is(body,#fc) [data-element-id=response-block]:has([data-element-id=response-select-panel]) [data-element-id=ai-response]{background:transparent!important}
html body:is(body,#fc) :is([data-element-id=response-select-checkbox],[data-element-id=chat-item-select-checkbox],[data-element-id=response-select-panel] input){accent-color:${accent}!important;border-color:${accent}!important}
html body:is(body,#fc) :is([data-element-id=response-select-panel],[data-element-id=chat-item-select-panel]) :is(:checked,[aria-checked=true],[data-state=checked],.bg-blue-600){background-color:${accent}!important;color:${bg}!important}
html body:is(body,#fc) [data-element-id^=chat-select-mode-]{color:${text}!important;background:${input}!important;border-color:${rule}!important;border-radius:11px!important}
html body:is(body,#fc) [data-element-id=chat-select-mode-bulk-menu-button]{background:${bubble}!important}
html body:is(body,#fc):is(body,#tabs) [role=tablist]:not([data-folio-tabs]) :is(button,[role=tab]){border-color:transparent!important;color:${muted}!important}
html body:is(body,#fc):is(body,#tabs) [role=tablist]:not([data-folio-tabs]) :is([aria-selected=true],[data-state=active],.border-blue-600){border-color:${accent}!important;color:${text}!important}
html body:is(body,#fc) :is([role=option],[role=menuitem],[data-folio-plugins] .cursor-pointer):is([aria-selected=true],.bg-gray-200,.bg-slate-200,.bg-blue-100,:hover){background:${bubble}!important;color:${text}!important}
html body:is(body,#fc) [role=switch]:disabled{opacity:.55!important}
html body:is(body,#fc):is(body,#danger) :is(button,a,[role=menuitem]):is([data-element-id*="delete-"],[data-element-id*="clear-"],[aria-label="Delete" i],[title="Delete" i],[aria-label="删除"]):not([data-element-id*=cancel],[data-element-id*=selection],[data-element-id*=confirm],[data-element-id*=permanent]){background:transparent!important;color:${danger}!important;-webkit-text-fill-color:currentColor!important}
html body:is(body,#fc):is(body,#danger) button:is([data-element-id*="delete"][data-element-id*="confirm"],[data-element-id*="clear"][data-element-id*="confirm"],[data-element-id*="permanent-delete"]){background:#793d39!important;color:#f5e0da!important;-webkit-text-fill-color:#f5e0da!important}
html body:is(body,#fc):is(body,#danger) :is(button,[role=menuitem])[data-element-id*="delete-"]:not([data-element-id*=cancel]) :is(span,svg){color:inherit!important;-webkit-text-fill-color:inherit!important}
html body:is(body,#fc):is(body,#icons):is(body,#custom) [data-folio-custom]{background:${ink}!important;mask:var(--fc-mask) center/contain no-repeat!important;-webkit-mask:var(--fc-mask) center/contain no-repeat!important;width:${s.iconSize}px!important;height:${s.iconSize}px!important;display:inline-block!important;object-position:200vw 200vh!important;border:none!important;border-radius:0!important;box-shadow:none!important;filter:none!important;mix-blend-mode:normal!important;overflow:hidden!important;flex:none!important;font-size:0!important}
html body [data-folio-custom] > *{visibility:hidden!important}
html body:is(body,#fc):is(body,#icons) :is([data-folio-mcp],[data-folio-tool-icon]):not([data-folio-custom]){background-color:${ink}!important}
html body:is(body,#fc):is(body,#icons) [data-folio-mcp]:not([data-folio-unit]){width:${s.iconSize}px!important;height:${s.iconSize}px!important}
html body:is(body,#fc):is(body,#icons) [data-folio-unit=show][data-folio-mcp]{width:${Math.min(22,s.iconSize-4)}px!important;height:${Math.min(22,s.iconSize-4)}px!important}
html body:is(body,#fc) :is([data-element-id=model-picker-model-item],[data-provider-name],[data-model-name]) :is(.rounded-full,.rounded-md):has(>img:only-child){background:transparent!important;box-shadow:none!important}
html body:is(body,#fc) :is([data-element-id=model-picker-model-item],[data-provider-name],[data-model-name]) img:not([data-folio-custom],[src*=avatar],[data-agent-id] *){filter:grayscale(1)!important}
html body:is(body,#fc):is(body,#send) button:is([data-element-id=stop-button],[data-element-id=multi-response-stop-button]){min-width:44px!important;min-height:44px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;background:transparent!important;color:${danger}!important;font-size:0!important}
html body:is(body,#fc):is(body,#send) button:is([data-element-id=stop-button],[data-element-id=multi-response-stop-button]) > *{position:absolute!important;clip-path:inset(50%)!important}
html body:is(body,#fc):is(body,#send) button:is([data-element-id=stop-button],[data-element-id=multi-response-stop-button])::after{content:"";width:15px;height:15px;border-radius:3px;background:${danger}}
html body:is(body,#fc):is(body,#send) button[data-element-id=send-button]::before{content:none!important}
html body:is(body,#fc):is(body,#send) button[data-element-id=send-button].rounded-s-lg:not(:has(.tabular-nums)){background:transparent!important;color:${accent}!important}
html body:is(body,#fc) [data-element-id=chat-space-end-part] :is(button[data-element-id=send-button],button[data-element-id=stop-button])[hidden]{display:none!important}
html body:is(body,#fc):is(body,#icons):is(body,#custom) [data-folio-custom=model]{width:24px!important;height:24px!important}
html body:is(body,#fc):is(body,#brand) [data-folio-brand]{background:transparent!important;box-shadow:none!important;color:${ink}!important}
html body:is(body,#fc):is(body,#brand) [data-folio-brand] svg :is(path,polygon,rect,circle):not([fill=none],[stroke]){fill:${ink}!important}
html body:is(body,#fc):is(body,#brand) [data-folio-brand] svg [stroke]:not([stroke=none]){stroke:${ink}!important}
html body:is(body,#fc):is(body,#brand) :is(.rounded-full,.rounded-md,.rounded-lg):has(>[data-folio-custom]:only-child){background:transparent!important;box-shadow:none!important}
html body:is(body,#fc):is(body,#send) [data-element-id=chat-space-end-part]:has([data-element-id=chat-input-textbox]:not(:placeholder-shown)):has([data-element-id=send-button]:not(:disabled,[hidden])) [data-element-id=voice-input-button]{display:none!important}
html body:is(body,#fc):is(body,#send) [data-element-id=chat-space-end-part]:has([data-element-id=voice-input-button]:not([hidden])):has([data-element-id=chat-input-textbox]:placeholder-shown) [data-element-id=send-button]:disabled{display:none!important}
html body:is(body,#fc):is(body,#send) :is([data-element-id=send-button],[data-element-id=stop-button]) + button[aria-haspopup]{margin-inline-start:8px!important;min-width:36px!important;background:transparent!important;color:${muted}!important}
html body:is(body,#fc) :is([data-element-id=chat-space-background],[data-element-id=main-content-area]) mark{background:${bubble}!important;color:${text}!important}
html body:is(body,#fc) :is([role=status],[role=alert])[class*="bg-white"]{background:${input}!important;color:${text}!important}
html body:is(body,#fc) :is([data-element-id=ai-response],[data-element-id=user-message]) :is(blockquote,th,td){border-color:${rule}!important}
html body:is(body,#fc) [data-element-id=ai-response] :is(th,code:not(pre code)){background:${side}!important;color:${text}!important}
html body:is(body,#fc) :is([data-element-id*=knowledge-base],[data-element-id*=chat-profile]) :is(.bg-white,.bg-slate-50,.bg-gray-50){background:${input}!important;color:${text}!important}
html body:is(body,#folio-chrome):is(body,#cards) :is([data-element-id=main-content-area],main) .rounded-xl > .bg-gradient-to-br.w-7:has(>svg:only-child){background:${bubble}!important;color:${ink}!important}
html body:is(body,#folio-chrome):is(body,#cards) .rounded-xl > .bg-gradient-to-br.w-7 > svg:only-child{color:${ink}!important}
html body:is(body,#folio-chrome):is(body,#cards) [data-element-id=models-tab-content] :is(.bg-green-100,.bg-green-500,.text-orange-500,.text-orange-600){background-color:${bubble}!important;color:${ink}!important}
html body:is(body,#folio-chrome):is(body,#cards) [data-element-id=models-tab-content] .bg-green-100 :is(span,svg){color:${text}!important}
html body:is(body,#folio-chrome):is(body,#tools) [data-element-id=plugins-list-item] :is(.w-4:has([data-folio-custom]),[data-folio-custom]){border-radius:0!important;box-shadow:none!important;overflow:visible!important}
html body:is(body,#folio-chrome):is(body,#tools) [data-element-id=plugins-list-item] .w-4:has([data-folio-custom]){background:transparent!important}
html body:is(body,#folio-chrome):is(body,#tools) [data-element-id=plugins-list-item] :is(.text-base svg,.text-base img):not([data-folio-custom]){color:${text}!important}
html body:is(body,#fc):is(body,#menu):is(body,#plane) .inline-flex:has(>button[data-element-id=send-button]) > div[data-headlessui-state]:has(>button.rounded-s-none){order:-1!important;margin-inline-end:14px!important}
html body:is(body,#fc):is(body,#menu):is(body,#plane) button[data-element-id=send-button] + div[data-headlessui-state] > button.rounded-s-none{width:44px!important;height:44px!important;border:none!important;background:none!important;color:${muted}!important;box-shadow:none!important;position:relative!important}
html body:is(body,#fc):is(body,#menu):is(body,#plane) button[data-element-id=send-button] + div[data-headlessui-state] > button.rounded-s-none > svg{opacity:0!important}
html body:is(body,#fc):is(body,#menu):is(body,#plane) button[data-element-id=send-button] + div[data-headlessui-state] > button.rounded-s-none:after{content:"";position:absolute;top:50%;left:50%;margin:-2px;width:4px;height:4px;background:currentColor;box-shadow:-7px 0 currentColor,7px 0 currentColor;border-radius:100%}
html body:is(body,#fc):is(body,#menu) [data-element-id=chat-open-sidebar-button]{color:${text}!important}
html body:is(body,#fc):is(body,#code) [data-element-id=response-code-block-panel]{border-radius:12px;background:${side}!important;border:1px solid ${rule}!important}
html body:is(body,#fc):is(body,#code) [data-element-id=response-code-block-panel] > .sticky{background:${bubble}!important;color:${text}!important;border-radius:11px 11px 0 0}
html body:is(body,#fc):is(body,#code) [data-element-id=response-code-block-panel] :is(pre,code,.sticky span,button){background:transparent!important;color:${text}!important;text-shadow:none!important}
html body:is(body,#fc):is(body,#code) [data-element-id=response-code-block-panel] pre span{color:${text}!important;text-shadow:none!important}
html body:is(body,#fc):is(body,#code) [data-element-id=response-code-block-panel] pre :is(.token.string,.token.keyword,.token.function,.token.builtin,.token.number){color:${dark?accent:muted}!important}
html body:is(body,#fc):is(body,#code) [data-element-id=response-code-block-panel] pre .token.comment{color:${muted}!important}
html body:is(body,#fc):is(body,#code) [data-element-id=ai-response] code:not(pre code){border-color:${rule}!important}
html body:is(body,#fc) img[src*="/provider-tools/code-execution.svg"]:not([data-folio-custom]){filter:${dark?'brightness(0) invert(.9)':'brightness(0)'}!important}
html body:is(body,#fc) [data-element-id=chat-files-filter-list] > div:first-child{flex-wrap:wrap!important;row-gap:10px!important}
html body:is(body,#fc) [data-element-id=chat-files-filter-list] > div:first-child > div:first-child{flex-basis:100%!important}
html body:is(body,#fc) [data-element-id=chat-files-filter-button]{font-size:14px!important;padding-inline:10px!important}
html body:is(body,#fc):is(body,#files) [data-element-id=chat-files-filter-button][aria-pressed=true]{background:${bubble}!important;box-shadow:inset 0 -2px ${accent}!important}
html body:is(body,#fc) [data-element-id=models-list-model-item] :is(.text-green-500,.text-green-600,.text-green-700,.text-orange-500,.text-orange-600){color:${accent}!important}
html body:is(body,#fc) [data-element-id=provider-settings-provider-item] .rounded-full.w-2:not([class*=red],[class*=orange]){background-color:${muted}!important}
html body:is(body,#fc) [data-element-id=provider-settings-provider-item] .rounded-full.w-2:is(.bg-green-500,.bg-green-600){background-color:${accent}!important}
html body:is(body,#selection) :is([data-element-id=response-select-panel],[data-element-id=chat-item-select-panel]) input[type=checkbox]:not(:checked){background-color:${input}!important;border:1.5px solid ${muted}!important}
html body:is(body,#selection) :is([data-element-id=response-select-panel],[data-element-id=chat-item-select-panel]) input[type=checkbox]:checked{background-color:${accent}!important;border-color:${accent}!important}
html body:is(body,#selection) :is([data-element-id=response-select-panel],[data-element-id=chat-item-select-panel]) label:has(input:checked) svg{color:${bg}!important}
html body:is(body,#home) [data-element-id=chat-space-background] .text-3xl:has(.font-inter) .font-inter{color:${text}!important;-webkit-text-fill-color:currentColor!important}
html body:is(body,#home) [data-element-id=chat-space-background] .text-3xl:has(.font-inter) .font-inter.text-blue-600{color:${accent}!important}
html body:is(body,#home) [data-element-id=chat-space-background] div:has(> .text-3xl .font-inter) + .text-base{color:${muted}!important}
html body:is(body,#chips) [data-element-id=chat-item-tags-list] :is(span,button,div[class*=bg-]){background:${bubble}!important;color:${text}!important}
html body:is(body,#chips) [data-element-id=chat-item-tags-list] :is(span,button,div[class*=bg-]) *{color:inherit!important}
html body:is(body,#chips) [data-element-id=chat-space-end-part] [data-element-id=more-options-button]:focus-visible{outline:2px solid ${accent}!important}
html body:is(body,#reader) [data-element-id=response-block] ${actionBar}{
 background:${input}!important;color:${text}!important;border:1px solid ${rule}!important;box-shadow:0 2px 8px #0002!important;
 border-radius:13px!important;gap:1px!important;padding:1px 4px!important;inset-inline-end:8px!important;bottom:-14px!important;max-width:calc(100% - 18px)!important;transition:none!important}
html body:is(body,#reader) [data-element-id=response-block] ${actionBar} :is(button,time,span,svg){
 background:transparent!important;color:${text}!important;-webkit-text-fill-color:currentColor!important;box-shadow:none!important;border:none!important}
html body:is(body,#reader) [data-element-id=response-block] ${actionBar} :is(time,span:not(button *)){color:${muted}!important}
html body:is(body,#reader) [data-element-id=response-block] ${actionBar} button{min-width:40px!important;min-height:40px!important}
html body:is(body,#reader) [data-element-id=response-block] ${actionBar} button:active{background:${bubble}!important}
html body:is(body,#reader):is(body,#pick) [data-element-id=response-block]:has([data-element-id=response-select-panel]){
 padding-inline:44px 10px!important;padding-block:9px!important;box-sizing:border-box!important;margin-block:5px!important;transition:none!important}
html body:is(body,#reader):is(body,#pick) [data-element-id=response-block]:has([data-element-id=response-select-panel]) [data-element-id=user-message]{
 background:${bubble}!important;border:1px solid ${rule}!important;color:${text}!important;border-radius:18px 18px 5px 18px!important;
 width:fit-content!important;max-width:94%!important;margin:1px 0 1px auto!important;padding:9px 13px!important}
html body:is(body,#reader):is(body,#pick) [data-element-id=response-block][data-message-role=user]:has([data-element-id=response-select-panel] :is(:checked,[aria-checked=true],[data-state=checked],.bg-blue-600)){
 background:color-mix(in srgb,${accent} 9%,${bg})!important}
html body:is(body,#reader):is(body,#pick) [data-element-id=response-block]:has([data-element-id=response-select-panel] :is(:checked,[aria-checked=true])) [data-element-id=user-message]{
 background:color-mix(in srgb,${accent} 26%,${bg})!important;border-color:color-mix(in srgb,${accent} 48%,${bg})!important}
html body:is(body,#reader) [data-element-id=response-select-panel]{top:12px!important;inset-inline-start:10px!important}
html body:is(body,#reader) [data-element-id=response-block]:has([data-element-id=response-select-panel]) ${actionBar}{display:none!important}
html body [data-element-id=chat-space-middle-part] :is([data-element-id=response-block],.response-block > .w-full,[data-element-id=user-message],[data-element-id=ai-response],.dynamic-chat-content-container > [class*="message-index-"]){transition:none!important;animation:none!important}
html body:is(body,#reader) [data-element-id=response-block]:has([role=group][aria-label="Message actions" i],[role=group]>[data-element-id=copy-message-button],[data-folio-actions],[data-element-id=message-actions],[data-element-id=response-actions]):not(:has([data-element-id=response-select-panel])){padding-block-end:35px!important}
html body:is(body,#reader) [data-element-id=response-block][data-message-role=user]:has([role=group][aria-label="Message actions" i],[role=group]>[data-element-id=copy-message-button],[data-folio-actions],[data-element-id=message-actions],[data-element-id=response-actions]):not(:has([data-element-id=response-select-panel])){padding-block-end:26px!important}
html body:is(body,#reader) [data-element-id=response-block] ${actionBar}{bottom:-13px!important;padding:0 5px!important;height:42px!important;box-sizing:border-box!important}
`;
 panelsOn(!s.off);paint(!s.off);thinking(!s.off);extras(s);keepReading(!s.off);
 const note=$('fontNote');
 note.textContent=s.off?'正在使用原界面':print&&fonts.length===3?'复古铅印 · 汇文明朝体（含旧字形）':localCN?'中文 · '+cnLabel:'中文优先使用宋体-简，不可用时由系统选择衬线字体';
 try{localStorage.setItem(key,JSON.stringify({...read(),typeRevision:2}))}catch{}
 }
 for(const event of ['input','change'])root.addEventListener(event,e=>{if(e.target===$('stroke')){
 updateWeight();try{localStorage.setItem(key,JSON.stringify({...read(),typeRevision:2}))}catch{}
 }else if(controls.includes(e.target))apply()});$('reset').onclick=()=>{set(initial);apply()};mode.addEventListener('change',apply);apply();restoreIcons();restorePack();cnBusy(true);storePack('read',null,'chinese').then(b=>b&&loadCN(b.bytes||b,false,b.title)).catch(()=>{$('fontNote').textContent='本地字体恢复失败，请重新导入'}).finally(()=>cnBusy(false));
}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start,{once:true});
})();

