'use strict';
const root=document.querySelector('.pc-directory');
const $=s=>root.querySelector('#'+s),pad=n=>String(n).padStart(2,'0');
const sessionKey='pc:directory:v2';
const names=book.map(c=>c.title);
const english=book.map(c=>c.english);
const numerals=['','一','二','三','四','五','六','七','八','九','十','十一','十二'];
const chapterName=n=>n?'第'+numerals[n]+'章':'绪论';
// Chapters always reflect the printed book, including unpublished sections.
function entry({id,title,star=false,page},ch,vol){
 const lesson=topics[id];
 const {label=title,sub='',slides=0,machine=label,device='',alias='',keywords='',pic,href:url}=lesson||{};
 return {key:id,id,ch,title,label,page,star,sub,slides,machine,device,alias,keywords,pic,vol,url};
}
const chapters=book.map(({title,chapter:ch,volume:vol,sections})=>{
 const ss=sections.map(s=>entry(s,ch,vol));
 return {key:'ch'+ch,ch,title,label:title,vol,ss,ready:ss.filter(s=>s.url).length,isChapter:true};
});
const sections=chapters.flatMap(c=>c.ss);
const catalogSize=sections.length;
$('all').querySelector('span').textContent='绪论 ＋ '+(chapters.length-1)+' 章 · '+catalogSize+' 节';
for(const [id,t] of Object.entries(topics)){
 if(!sections.some(s=>s.id===id))sections.push(entry({id,title:t.label},null,null));
}
const released=sections.filter(s=>s.url);
const volName=v=>v==='upper'?'上册':'下册';
const chevron='<svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg>';
const play='<svg viewBox="0 0 24 24"><path d="M5 3L21 12 5 21Z"/></svg>';
const launch='<span class="go play" aria-hidden="true">'+play+'</span>';
const home=()=>({page:'live',vol:'live',sel:topics['3.1']?'3.1':released[0]?.id,top:0});
let state=home(),stack=[],items=[],active=-1,lastMove='';
const list=$('list'),query=$('query'),art=$('art');
// Group equal strokes into paths so a resize doesn't create hundreds of SVG nodes.
function markPaths(marks,colors,wide,thin){
 return marks.map((d,i)=>'<path d="'+d+'" fill="none" stroke="'+colors[i]+'" stroke-width="'+(i?thin:wide)+'"/>').join('');
}
function room(){
 const r=$('room').getBoundingClientRect(),d=$('desk').getBoundingClientRect(),w=r.width,h=r.height,sx=d.left-r.left,sy=d.top-r.top;
 if(sy<1||sx<1){$('ticks').innerHTML='';return}
 const scale=w/(w-2*sx);
 for(const [i,p] of Array.from(root.querySelectorAll('.panel')).entries()){
  const dir=i?-1:1;
  p.style.transform='matrix3d(1,0,0,0,'+dir*sx*scale/sy+','+scale+',0,'+dir*(scale-1)/sy+',0,0,1,0,0,0,0,1)';
 }
 const half=h/2,edge=half-sy,marks=['','',''];
 for(let j=-48;j<=48;j++){
  const p=j/48,major=j%6===0,mid=j%3===0,f=major?.29:mid?.56:.71,xi=f*sx;
  const y1=half+p*(half-f*sy),y2=half+p*edge;
  marks[major?0:mid?1:2]+='M'+xi+' '+y1+'L'+(sx-3)+' '+y2;
 }
 let lines=markPaths(marks,['#ab3c1c','#696968','#353536'],1.65,.95);
 lines+='<path d="M0 0L'+sx+' '+sy+'M0 '+h+'L'+sx+' '+(h-sy)+'" stroke="#ff4918" stroke-width="2.5"/>';
 lines+='<path d="M'+(sx*.9)+' '+half+'l-'+(sx*.23)+' -'+(sx*.15)+'v'+(sx*.3)+'Z" fill="#ff4918"/>';
 $('ticks').innerHTML='<g>'+lines+'</g><g transform="translate('+w+' 0) scale(-1 1)">'+lines+'</g>';
}
const clock=root.querySelector('.dial');
let rings='<g fill="none" stroke="#686863"><circle r="182" stroke-width=".6"/><circle r="159" stroke-width=".55"/><circle r="120" stroke-dasharray="2 7" stroke-width=".7"/><circle r="174" stroke="#ff4b17" stroke-dasharray="125 968.3" stroke-width="2.2" id="sweep"/></g>';
const ticks=['','',''];
for(let i=0;i<180;i++){
 const a=i*Math.PI/90,pt=r=>(r*Math.sin(a)).toFixed(3)+' '+(-r*Math.cos(a)).toFixed(3);
 const z=i%15===0?0:i%5===0?1:2;
 ticks[z]+='M'+pt(181)+'L'+pt([162,169,176][z]);
}
clock.innerHTML=rings+markPaths(ticks,['#fa501b','#969691','#70706c'],1.9,.78);
const colorButton=$('light');
let paper=true;
try{paper=localStorage.getItem('pc:plates:2')!=='dark'}catch{}
function setPaper(){
 $('preview').classList.toggle('paper',paper);
 colorButton.setAttribute('aria-pressed',String(paper));
 colorButton.setAttribute('title',(paper?'换为深色图版':'换为浅色图版')+'  D');
 colorButton.setAttribute('aria-label',paper?'换为深色图版':'换为浅色图版');
}
function changePaper(){
 paper=!paper;setPaper();
 try{localStorage.setItem('pc:plates:2',paper?'paper':'dark')}catch{}
}
colorButton.onclick=changePaper;
setPaper();
const artNames=['物理化学',...names.slice(1)];
const legends=book.map(c=>c.figure);
function colorPlate(svg){
 return svg.replace(/#111214|#101112/gi,'var(--blank)').replace(/#efece3(?![0-9a-f])/gi,'var(--figure)').replace(/#858682/gi,'var(--etched)').replace(/#ff501e(?![0-9a-f])/gi,'var(--signal)');
}
function workbook(e){
 if(e.ch==null)e={ch:0};
 const sketch=e.ch<7?upperPlate(e.ch):lowerPlate(e.ch);
 return '<div class="engraving"><svg viewBox="0 0 400 350" role="img" aria-label="'+artNames[e.ch]+'，'+legends[e.ch]+'">'+colorPlate(sketch)+'</svg></div>'
}
let lastArt='',lastCaption='';
function preview(e,i){
 $('prev').disabled=$('next').disabled=items.length<2;
 $('stage').classList.toggle('book',!e?.pic);
 const canJump=e?.ch!=null&&!e.isChapter&&state.page!=='sections';
 $('where').disabled=!canJump;
 $('where').title=canJump?'查看本章目录':'';
 $('keyAction').parentElement.hidden=!e||(!e.url&&!e.isChapter&&state.page!=='search');
 if(!e){
  stopPreview();
  $('viewTitle').textContent='全书检索';$('count').textContent='';
  $('plate').innerHTML='<b>物理化学</b><small>第七版 · 上下册</small>';
  $('subject').textContent='COURSE INDEX';lastArt=lastCaption='';art.innerHTML=workbook({ch:0});return;
 }
 const n=e.ch;
 $('subject').textContent=english[n]||'PHYSICAL CHEMISTRY';
 $('viewTitle').textContent=n==null?'已上线课件':volName(e.vol)+'　/　'+chapterName(n);
 $('count').innerHTML=e.isChapter?'<span>'+e.ss.length+'</span> 节':'<span>§ '+esc(e.id)+'</span>'+(e.page==null?'':'<i>·</i> P. '+e.page);
 $('sweep').style.transform='rotate('+(i*360/items.length-72)+'deg)';
 $('keyAction').textContent=e.url?'进入课件':e.isChapter?'展开章节':'定位小节';
 const label=e.url&&e.pic?e.machine:artNames[n]||e.label;
 const tag=e.url&&e.pic?e.device:n==null?e.sub:(e.isChapter||e.url)?('章首图　/　'+legends[n]):'章首图 · '+legends[n]+'　/　暂无课件';
 const caption='<b>'+esc(label)+'</b><small>'+esc(tag)+'</small>';
 if(lastCaption!==caption){$('plate').innerHTML=caption;lastCaption=caption}
 const key=e.url?e.id+(e.pic?'':'-plate'):'ch'+n;
 if(lastArt===key)return;
 stopPreview();
 lastArt=key;
 if(!e.url){art.innerHTML=workbook(e);return}
 const link=document.createElement('a');
 link.href=e.url;link.dataset.topic=e.id;link.setAttribute('aria-label','进入'+e.label+'课件');link.tabIndex=-1;
 if(e.pic){
  const im=new Image();im.alt=e.machine;im.draggable=false;
  im.onerror=()=>{if(lastArt===key&&items[active]?.id===e.id)preview({...e,pic:null},active)};
  im.src=e.pic;link.append(im);
 }else link.innerHTML=workbook(e);
 link.onclick=handoff;
 art.replaceChildren(link);
}
// Preserve the existing one-canvas hover renderer without pulling it into the initial view.
// A real pointer move or keyboard selection starts it. Static previews work without WebGL.
let startPreview,renderer,requested=null;
function bindPreview(){
 if(renderer)renderer.selectPreview(requested);
 else if(startPreview)startPreview(requested?.dataset.topic);
}
function runPreview(){
 const link=art.querySelector('a');
 if(!link?.querySelector('img')||requested===link||$('preview').clientHeight<1)return;
 requested=link;
 bindPreview();
}
function stopPreview(){
 if(requested){requested=null;bindPreview()}
}
function handoff(){
 remember();
 if(!renderer?.ready||!requested||renderer.hover!==requested||renderer.selection?.[2]!==requested.querySelector('img'))return;
 try{sessionStorage.setItem('v2-handoff',JSON.stringify({topic:renderer.key,elapsed:renderer.clock,stamp:Date.now()}))}catch{}
}
window.__studio={
 kind:'directory',
 enablePreview(start){startPreview=start;if(requested)bindPreview()},
 rendererReady(instance){renderer=instance;bindPreview()}
};
const remember=()=>{try{sessionStorage.setItem(sessionKey,JSON.stringify({state:snapshot(),stack}))}catch{}};
const snapshot=()=>({...state,top:list.scrollTop});
function jump(next,reset=false){
 if(reset)stack=[];else stack.push(snapshot());
 state=next;render(next.page==='search');remember();
}
function previous(){
 if(state.page==='live'&&!stack.length)return;
 state=stack.pop()||home();render();remember();
}
function choose(i,reveal=false,focus=false){
 if(!items.length)return;
 i=(i+items.length)%items.length;
 const elem=list.children[i];
 if(active!==i){
  if(active>=0){list.children[active]?.classList.remove('selected');list.children[active]?.removeAttribute('aria-current')}
  active=i;state.sel=items[i].key;
  elem.classList.add('selected');elem.setAttribute('aria-current','true');
  preview(items[i],i);
 }
 if(reveal){
  const top=elem.offsetTop,bottom=top+elem.offsetHeight;
  if(top<list.scrollTop)list.scrollTop=top;
  else if(bottom>list.scrollTop+list.clientHeight)list.scrollTop=bottom-list.clientHeight;
 }
 if(reveal)updateTrack();
 if(focus&&elem.tabIndex>=0)elem.focus({preventScroll:true});
}
function move(step){
 if(items.length){choose(active+step,true);remember()}
}

function openChapter(c,selected){
 const first=selected||c.ss.find(entry=>entry.url)?.key||c.ss[0].key;
 jump({page:'sections',vol:c.vol,ch:c.ch,sel:first,focusItem:true,top:0});
}
$('where').onclick=()=>{const entry=items[active];if(entry?.ch!=null&&!entry.isChapter&&state.page!=='sections')openChapter(chapters[entry.ch],entry.id)};
function updateTrack(){
 // Transformed rows can momentarily extend scrollHeight during the entrance animation.
 const last=list.lastElementChild,shown=list.clientHeight,top=list.scrollTop;
 const total=last?last.offsetTop+last.offsetHeight:0;
 const scrollable=total>shown+2&&shown>0;
 $('track').hidden=!scrollable;
 if(scrollable){
  const h=Math.max(7,100*shown/total);
  $('slider').style.height=h+'%';
  $('slider').style.top=(100-h)*Math.min(1,Math.max(0,top/(total-shown)))+'%';
 }
 if(state.page==='sections'&&scrollable){
  const rows=Array.from(list.children);
  const visible=rows.filter(r=>r.offsetTop+r.offsetHeight>top+3&&r.offsetTop<top+shown-3);
  if(visible.length){
   const first=rows.indexOf(visible[0])+1,last=first+visible.length-1;
   $('sub').textContent=first+'–'+last+' / '+items.length+' 节';
  }
 }else if(state.page==='sections'){
  $('sub').textContent=items.length+' 节'+(chapters[state.ch].ready?' · '+chapters[state.ch].ready+' 已上线':' · 教材索引');
 }
}

function activate(e){
 if(!e)return;
 if(e.isChapter){openChapter(e);return}
 if(e.url){list.children[active].click();return}
 if(state.page==='search'){jump({page:'sections',vol:e.vol,ch:e.ch,sel:e.id,focusItem:true,top:0});return}
}
function esc(value){
 return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
function makeRow(e,i){
 const rich=state.page==='live',search=state.page==='search',action=!!(e.isChapter||e.url||search);
 const row=document.createElement(e.url?'a':action?'button':'div');
 row.className='row'+(e.isChapter||rich?'':' short')+(e.url?' released':'');
 row.dataset.key=e.key;if(search&&!e.url)row.className+=' locate';
 if(e.isChapter&&state.page==='all'&&(e.ch===0||e.ch===7))row.className+=' separator';
 if(e.url){row.href=e.url;row.setAttribute('aria-label',(e.star?'＊':'')+'§ '+e.id+' '+e.label+'，进入课件，'+e.slides+'幕')}
 if(e.isChapter){
  row.innerHTML='<span class="number">'+pad(e.ch)+'</span><div class="rowname"><strong>'+esc(e.title)+'</strong></div><span class="chapter-count">'+(e.ready?e.ready+' 节已上线　/　':'')+e.ss.length+' 节</span><span class="go">'+chevron+'</span>';
 }else{
  const note=rich||e.ch==null?e.sub:(search?volName(e.vol)+' · '+chapterName(e.ch)+' · 第 '+e.page+' 页':e.url?'第 '+e.page+' 页':'');
  row.innerHTML='<span class="number">'+(e.star?'<sup>＊</sup>':'')+'§ '+e.id+'</span><div class="rowname"><strong>'+esc(rich?e.label:e.title)+'</strong>'+(note?'<small>'+esc(note)+'</small>':'')+'</div><span class="meta">'+(e.url?e.slides+' 幕':search?'定位':'P. '+e.page)+'</span>'+(e.url?launch:'');
  if(!action){row.setAttribute('aria-disabled','true');row.title='教材第 '+e.page+' 页 · 暂无课件'}
 }
 row.addEventListener('pointermove',ev=>{
  if(ev.pointerType==='touch'||ev.buttons||lastMove===ev.clientX+'@'+ev.clientY)return;
  lastMove=ev.clientX+'@'+ev.clientY;choose(i);runPreview();
 });
 row.addEventListener('focus',()=>{
  choose(i,true);
  if(!touching&&row.matches(':focus-visible')&&e.url)runPreview();
 });
 row.addEventListener('click',()=>{choose(i);if(e.url)handoff();else if(action)activate(e)});
 return row;
}
function normal(x){return String(x??'').normalize('NFKC').toLowerCase().replace(/[\s§\*—–\-·]/g,'').replaceAll('。','.')}
function results(q){
 const term=normal(q).replace(/^0+(?=[1-9])/, '');
 if(!term)return released;
 const numeric=/^\d+(\.\d*)?$/.test(term);
 return sections.map(x=>{
  const fields=[x.title,x.label,x.machine,x.sub,x.alias,x.device,...x.keywords.split(' '),x.id+x.title,x.id+x.label];
  const category=x.ch==null?[]:[names[x.ch],chapterName(x.ch),'第'+x.ch+'章',english[x.ch],volName(x.vol)];
  let rank=9;
  if(numeric){
   if(x.id===term)rank=0;
   else if(x.id.startsWith(term.includes('.')?term:term+'.'))rank=3;
  }else if(fields.some(f=>normal(f)===term))rank=x.url?0:1;
  else if(fields.some(f=>normal(f).includes(term)))rank=x.url?2:3;
  else if(category.some(f=>normal(f).includes(term)))rank=5;
  return {x,rank}
 }).filter(y=>y.rank!==9).sort((a,b)=>a.rank-b.rank).map(y=>y.x);
}
function render(focusQuery=false){
 stopPreview();
 const {page,vol,ch,sel,top}=state,search=page==='search';
 const tab=search?stack[stack.length-1]?.vol:vol;
 root.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===tab)));
 $('bodygrid').dataset.search=search;$('finder').hidden=!search;$('heading').hidden=search;
 $('back').hidden=page==='live';$('all').setAttribute('aria-pressed',String(page==='all'));
 $('all').querySelector('b').textContent=page==='all'?'已上线课件':'全部章节';
 const title=$('title'),sub=$('sub');
 $('returnHelp').hidden=page==='live';$('colorHelp').hidden=page!=='live';
 if(search){
  if(query.value!==(state.q||''))query.value=state.q||'';
  items=results(query.value);$('matches').textContent=normal(query.value)?items.length+' 项':'';
 }else if(page==='live'){
  title.textContent='课件目录';items=released;sub.textContent=items.length+' 节　/　'+items.reduce((v,x)=>v+x.slides,0)+' 幕';
 }else if(page==='sections'){
  title.textContent=ch?chapterName(ch)+'　'+names[ch]:names[ch];items=chapters[ch].ss;
  sub.textContent=items.length+' 节'+(chapters[ch].ready?' · '+chapters[ch].ready+' 已上线':' · 教材索引');
 }else{
  items=page==='all'?chapters:chapters.filter(c=>c.vol===vol);
  title.textContent=page==='all'?'全部章节':volName(vol)+' · 章节目录';
  sub.textContent=page==='all'?'上册 ﹢ 下册':items.reduce((n,c)=>n+c.ss.length,0)+' 节';
 }
 $('miniCount').textContent=search?'全书检索':page==='live'?'上下册 · '+catalogSize+' 节':page==='sections'?'第七版 · '+volName(vol):'第七版 · 物理化学';
 list.dataset.kind=page==='live'?'live':page==='all'||page==='chapters'?'chapter':'sections';active=-1;
 if(list.children.length)list.scrollTop=0;
 list.replaceChildren(...items.map(makeRow));
 if(!items.length){
  list.innerHTML='<div class="empty"><b>找不到这一节</b><p>试试「卡诺」或「2.11」</p><button>清空搜索</button></div>';
  list.querySelector('button').onclick=()=>{query.value='';query.dispatchEvent(new Event('input'));query.focus()};
  preview(null,-1);
 }else{
  if(top)list.scrollTop=top;
  const pos=items.findIndex(x=>x.key===sel);choose(Math.max(0,pos),!!state.focusItem);
  if(state.focusItem&&page==='sections'&&items[pos]?.url&&pos===items.length-2)list.scrollTop=list.scrollHeight;
  if(state.focusItem&&page==='live')choose(active,true);
  delete state.focusItem;
 }
 updateTrack();
 if(search&&focusQuery)query.focus({preventScroll:true});
}
function switchTab(t){
 if(t==='live')jump(home(),true);
 else {
  const before=state.page==='live'?snapshot():stack.find(k=>k.page==='live')||home();
  stack=[before];state={page:'chapters',vol:t,sel:t==='upper'?'ch2':'ch7',top:0};render();remember();
 }
}
function toggleSearch(){if(state.page==='search'){previous();return}jump({page:'search',q:'',top:0,sel:state.sel})}
function full(){
 const target=$('room');
 if(document.fullscreenElement===target)document.exitFullscreen().catch(()=>{});
 else if(!document.fullscreenElement&&target.requestFullscreen)target.requestFullscreen().catch(()=>{});
}
if(!document.fullscreenEnabled)$('fullButton').hidden=true;
function projection(){
 const b=$('fullButton'),on=document.fullscreenElement===$('room');
 $('room').classList.toggle('projecting',on);
 resize();if(active>=0)choose(active,true);
 b.title=on?'退出全屏':'全屏  F';b.setAttribute('aria-label',on?'退出全屏':'进入全屏');
 b.querySelector('path').setAttribute('d',on?'M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6':'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6');
}
$('fullButton').onclick=full;
$('brand').onclick=()=>switchTab('live');
root.querySelectorAll('[data-tab]').forEach(el=>el.onclick=()=>switchTab(el.dataset.tab));
$('all').onclick=()=>state.page==='all'?switchTab('live'):jump({page:'all',vol:'all',top:0});
$('back').onclick=$('closeSearch').onclick=previous;
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);
$('searchButton').onclick=toggleSearch;
let composing=false;
function search(){
 if(state.page!=='search'||state.q===query.value)return;
 state.q=query.value;state.sel=null;state.top=0;render();
}
query.addEventListener('compositionstart',()=>{composing=true});
query.addEventListener('compositionend',()=>{composing=false;search()});
query.addEventListener('blur',()=>{composing=false});
query.oninput=ev=>{if(!ev.isComposing&&!composing)search()};
function keys(ev){
 if(!root.isConnected||ev.defaultPrevented||ev.ctrlKey||ev.metaKey||ev.altKey||ev.isComposing||composing||ev.keyCode===229)return;
 const t=ev.target,k=ev.key;
 if(t!==document.body&&!root.contains(t))return;
 if(t.isContentEditable||t!==query&&t.closest?.('input,textarea,select'))return;
 if(k==='Escape'){
  if(document.fullscreenElement)return;
  ev.preventDefault();previous();return;
 }
 if(t===query&&(!['ArrowUp','ArrowDown','Enter'].includes(k)||ev.shiftKey||query.selectionStart!==query.selectionEnd))return;
 if(k==='ArrowUp'||k==='ArrowDown'||((k==='ArrowLeft'||k==='ArrowRight')&&t!==query)){
  ev.preventDefault();move(k==='ArrowUp'||k==='ArrowLeft'?-1:1);
  if(t!==query)list.focus({preventScroll:true});
  runPreview()
  return;
 }
 if((k==='Enter'||k===' '&&t!==query)&&(t===document.body||t===query||t===list||t.closest?.('.row'))){
  ev.preventDefault();if(!ev.repeat)activate(items[active]);return;
 }
 if(t===query||ev.repeat)return;
 if(k==='/'){ev.preventDefault();if(state.page!=='search')toggleSearch();else query.focus()}
 if(k.toLowerCase()==='d'){ev.preventDefault();changePaper()}
 if(k.toLowerCase()==='f'){ev.preventDefault();full()}
}
let listeners,observer,touching=false;
function resize(){
 const vv=window.visualViewport;
 root.style.setProperty('--pc-height',vv&&vv.scale===1&&vv.height<innerHeight-1?vv.height+'px':'100dvh');
 room();updateTrack();
 if(renderer)renderer.invalid=true;
}
function attach(){
 if(listeners)return;
 listeners=new AbortController();
 const {signal}=listeners;
 const passive={passive:true,signal};
 window.addEventListener('keydown',keys,{signal});
 root.addEventListener('pointerdown',e=>{touching=e.pointerType==='touch'},passive);
 root.addEventListener('keydown',()=>{touching=false},passive);
 document.addEventListener('fullscreenchange',projection,{signal});
 window.addEventListener('resize',resize,passive);
 window.visualViewport?.addEventListener('resize',resize,passive);
 list.addEventListener('scroll',updateTrack,passive);
 if(typeof ResizeObserver!=='undefined'){
  observer=new ResizeObserver(updateTrack);observer.observe(list);
 }
 art.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!e.buttons)runPreview()},passive);
 $('bodygrid').addEventListener('pointerleave',stopPreview,passive);
 root.addEventListener('focusout',e=>{if(!list.contains(e.relatedTarget))stopPreview()},{signal});
 window.addEventListener('pagehide',e=>{
  remember();stopPreview();observer?.disconnect();listeners.abort();listeners=null;
  if(e.persisted)window.addEventListener('pageshow',()=>{attach();projection()},{once:true});
 },{once:true,signal});
 resize();
}
function restore(){
 try{
  const saved=JSON.parse(sessionStorage.getItem(sessionKey));
  const valid=s=>s&&['live','sections','chapters','all','search'].includes(s.page)&&
   (s.page!=='sections'||Number.isInteger(s.ch)&&chapters[s.ch])&&
   (s.page!=='search'||typeof s.q==='string')&&Number.isFinite(s.top);
  if(valid(saved?.state)&&Array.isArray(saved.stack)&&saved.stack.every(valid)){
   state=saved.state;stack=saved.stack;
  }
 }catch{}
}
restore();render();attach();
document.fonts?.ready.then(()=>{if(listeners)updateTrack()});
