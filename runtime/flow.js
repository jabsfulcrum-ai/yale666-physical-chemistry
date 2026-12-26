import * as T from 'three'
import {ease,pose,clamp,mix,rad} from './system'
import {fract,seed,path} from './traces'
const tilt=3.6*rad,axis=new T.Vector3(0,Math.sin(tilt),Math.cos(tilt))
const normal=[0,0,0,12,6,0,3.6,0],display=[0,.21,0,13.78,7.15,-19,9,1]
const originalRoute='M68 70 H320 A52 52 0 0 1 372 122 V290 A52 52 0 0 0 424 342 H732 C764 342 778 326 820 326 A104 104 0 0 1 923.305 418 C923.768 426 928 430 936 430 H1132'
let curve,previous
function getBore(d=originalRoute){
 if(previous===d)return curve
 const svg=document.createElementNS('http://www.w3.org/2000/svg','path')
 svg.setAttribute('d',d)
 const L=svg.getTotalLength(),N=2048
 const points=Array.from({length:N+1},(_,i)=>{
  const p=svg.getPointAtLength(L*i/N),x=(p.x-600)/100
  // Beyond the first elbow the turbine runs in the plane normal to its shaft.
  const z=.082*ease(x,.92,1.51)*(1-ease(x,3.28,3.85))
  return [x,((300-p.y)/100+z*Math.sin(tilt))/Math.cos(tilt),z]
 })
 previous=d
 return curve=u=>{
  const n=clamp(u)*N,i=Math.min(N-1,Math.floor(n))
  return points[i].map((p,k)=>mix(p,points[i+1][k],n-i))
 }
}
const passage=t=>.254*ease(t,2.22,5.30)+.128*ease(t,5.44,7.74)+.253*ease(t,7.86,10.1)+.230*ease(t,11.88,14.78)+.135*ease(t,14.78,16.5)
const show=(r,names)=>Object.entries(r.parts).forEach(([name,part])=>part.visible=names.includes(name))
function runner(r,angle){r.at('rotor').quaternion.setFromAxisAngle(axis,-angle)}
export const flow={
 model:'flow',title:'换热器与涡轮机',en:'STEADY FLOW / TURBINE',fig:'02 / 12',duration:19,
 stops:[[0,'整机','先看两处固定截面。管路从左上入口通向右下出口。'],
 [2.22,'入口','选中一小团物料。跟着橙点走，温度、焓等状态量都可能变化。'],
 [5.3,'换热','物料沿内管向下，盘管在外侧供热。金色短线标出热量穿过管壁的位置。'],
 [9.85,'进轮','沿连接管来到轮前，先看清传动轴与端盖的相对位置。'],
 [11.65,'开盖','端盖沿轴线退出，露出弯扭叶片。剖视中，流道与轴承分开。'],
 [13.5,'做功','物料改变流动方向，推动叶轮。转轴向外传递功，物料的轴功为负。'],
 [16.28,'出口','所选物料越过出口截面。稳态下，另一份物料仍在入口进入。'],
 [18.9,'正交','回到控制体。稳态不积累质量，入口与出口的质量流率相等。']],
 key:'橙点是选中物料，浅点表示流向。进度按路径长度标记，镜头停顿和动画速度不代表流速。',
 render(r,d,c){
  const {mode,clock,S,time:t}=c,film=mode==='film',room=['catalog','room'].includes(mode)
  show(r,['frame','rotor','cover','wheelCover'])
  const step=film?passage(t):mode==='lab'&&S.p===4?S.s:fract(.07+clock/7.6)
  const fn=getBore(c.stream)
  const opening=mode==='poster'&&S.p===1
  const cut=film?ease(t,.49,1.72):opening?ease(c.intro,1.18,2.24):1,uncover=film?ease(t,10.14,11.08):opening?ease(c.intro,1.36,2.13):1,slide=film?ease(t,11.05,12.53):opening?ease(c.intro,2.10,3.04):1
  r.at('cover',0,6*ease(cut,.42,1),2.22*ease(cut,0,.6));r.show('cover',cut<1)
  r.at('wheelCover',0,uncover*.115+slide*4.74,uncover*1.75);r.show('wheelCover',slide<1)
  const angle=film?Math.max(0,t-11.82)*1.89*ease(t,11.82,13.15):mode==='lab'&&S.p===4?step*2*Math.PI:clock*.78
  runner(r,angle)
  if(cut>.1){
   const activity=film?ease(t,1.83,2.32):1
   for(let i=0;i<54;i++){
    const u=fract((film?clock*.129:mode==='lab'&&S.p===4?step:clock*.143)+i/54)
    if(film&&u>.639&&t<11.94)continue
    d.trace(fn,u,.065,1,.83*activity,false,.003)
   }
   if(mode!=='lab'||S.p===4)d.trace(fn,step,.147,0,1,true,.004)
   if(!film||t>4.38&&t<9)
    for(const side of [-1,1])for(let i=0;i<5;i++){
     const u=fract(clock*.77+i*.318)
     d.trace(v=>[-2.28+side*(.467-v*.313),1.39-i*.23,.065],u,.063,3,Math.sin(u*Math.PI),false,.066)
    }
  }
  const point=fn(step),enter=[-4.54,2.03,0,3.48,2.66,-39,11,1],hx=[-2.26,1,0,3.77,3.53,-21,9,1]
  const follow=[point[0]+.18,point[1]-.09,.05,4.65,3.14,-9,8,1],wheel=[2.2,-1.22,.31,4.34,3.41,-17,9,1],out=[4.4,-1.19,0,4.68,3.05,22,9,1]
  let view=room?display:normal
  if(film)view=pose(t,[0,display],[.52,display],[2.14,enter],[2.5,enter],[3.66,follow],[4.39,follow],[5.57,hx],[7.07,hx],[8.45,follow],[8.94,follow],[10.22,[1.9,-.85,.4,5.58,4.31,-29,15,1]],[11.57,[2.12,-.14,.63,5.96,5.1,-38,19,1]],[13.01,wheel],[14.29,wheel],[16.17,out],[16.55,out],[18.87,normal])
  return {view,read:`沿程  ${(step*100).toFixed(1)} %   /   1 → 2`,step,point,angle}
 }
}
export const section={
 model:'flow',title:'固定截面',fig:'02 / 12',en:'CONTROL SURFACE',duration:10,
 stops:[[0,'截面','橙色圆环固定在管壁上。观察对象是一处位置。'],[2.2,'更替','一批物料离开，又一批越过同一个面。'],[5,'稳态','这里每秒通过的质量保持不变，局部温度也不随时间改变。'],[8.3,'随行','若跟着同一份物料继续向下游走，它的状态仍可改变。']],
 key:'浅点标示连续流向，橙点标示一份物料。Aₛ 固定，截面平均流速 u = V̇ / Aₛ。',
 render(r,d,c){
  show(r,['sample'])
  const film=c.mode==='film',t=c.time
  for(let i=0;i<66;i++){
   const q=seed(i)*Math.PI*2,u=fract(seed(i+601)+t*.22),w=Math.sqrt(seed(i+901))*.81
   const route=v=>[v*7.93-3.965,w*Math.cos(q),w*Math.sin(q)]
   d.trace(route,u,.072+seed(i+800)*.04,1,.76,false,.006)
  }
  const u=film?clamp(t/10):fract(.33+t*.18)
  d.trace(v=>[7.93*v-3.965,.12,.45],u,.196,0,1,true,.012)
  const wide=[0,.01,0,9.68,3.8,-15,8,1],close=[0,0,0,5.85,3.53,-36,12,1]
  return {view:film?pose(t,[0,wide],[3,close],[5.84,close],[8.55,[1.18,0,.2,6.68,4,20,5,1]],[10,wide]):wide,read:'Aₛ  固定   /   ∂T/∂t = 0'}
 }
}
const unit=(x,y,z=0)=>[(x-320)/100,(410-y)/100/Math.cos(2.5*rad),-z/100]
const streams=[230,320,410].map(x=>path([[574,648],[350,648],[335,652],[324,663],[320,678],[320,689],[316,696],[304,701],[286,701],[275,696],[270,680],[270,638],[270+Math.sign(x-270)*5,622],[270+Math.sign(x-270)*15,616],[x,616],[x,161],[x,147],[(x+320)/2,125],[320,104],[320,42]].map(a=>unit(...a))))
const carrier=path([[66,556],[196,556],[196,469],[196,430,44],[275,403,44],[365,372,44],[444,347,44],[444,293],[444,222],[574,222]].map(a=>unit(...a)))
const body=[0,-.05,0,7.62,9,-24,10,1],side=[0,0,0,6.4,8.2,0,2.5,0]
export const reactor={
 model:'reactor',title:'管式催化反应器',en:'CATALYTIC REACTOR',fig:'02 / 12',duration:19,
 stops:[[0,'外壳','先定位右下的原料入口、顶部的出口和壳程两端。'],[3.74,'半剖','气室连接三根催化剂管。上下管板把管内、管外两股物料分开。'],
 [6.23,'管束','沿剖口抽出管束，观察每根管的筛网、密封与催化剂床。拆解期间停止示踪。'],
 [9.22,'气室','反应气体由右下进入，弯管把它送入下气室，再分配到三根管。'],
 [11.37,'管内','沿管内的催化剂床上行，进入上气室，从顶部流出。'],
 [13.34,'管外','载热体由左下进入，绕过管束背面，在管外向上流动，再由右上流出。'],
 [15.54,'传热','穿过管壁的是热量。对反应物流和载热体分别列式，两个热量数值相同、符号相反。'],
 [18.8,'正交','两条物料路径互不连通。切换所选系统时，观察同一份热量的符号。']],
 key:'橙点指反应气体，浅点指载热体。金色短线表示隔壁传热，取自本幕的净热量设置。示踪不表示反应速率。',
 render(r,d,c){
  const {mode,S,clock,time:t}=c,film=mode==='film'
  const closed=mode==='lab'&&c.step===2,open=film?ease(t,.9,3.53):closed?0:1
  const pull=film?ease(t,4,4.96)*(1-ease(t,7.77,8.66)):0,slide=film?ease(t,4.93,6.13)*(1-ease(t,6.77,7.84)):0
  r.at('cover',-6.6*ease(open,.36,1),0,2.52*ease(open,0,.55));r.show('cover',open<1)
  r.at('tubeCover',-6.6*ease(open,.46,1),0,1.92*ease(open,.14,.65));r.show('tubeCover',open<1)
  r.at('bundle',3.72*slide,0,2.18*pull)
  const amount=S.x17??36
  const fg=film||mode==='poster'||S.chem==='gas',fs=film||mode==='poster'||S.chem==='shell'
  if(open>.98&&pull===0){
   const gain=film?ease(t,8.68,9.19):1
   for(let j=0;j<3;j++)d.line(streams[j],clock*.19+j*.232,16,.105,0,gain*(fg?1:.19),.006)
   d.line(carrier,clock*.16,19,.12,1,(film?ease(t,11.84,12.65):1)*(fs?1:.23),.008)
   if(amount>0&&(!film||t>=14.1))for(const x of [-.9,0,.9])for(const sign of [-1,1])for(let i=0;i<4;i++){
    const u=fract(clock*.76+.22*i)
    d.trace(v=>[x+sign*(.154+.25*v),1.34-i*.74,.061],u,.071,3,Math.sin(u*Math.PI)*(.5+amount/144),false,.098)
   }
  }
  const apart=[1.54,.16,1,10.04,9.5,-17,10,1],full=[0,0,0,7,8.93,-8,4,1],macro=[0,.34,.1,3.82,3.22,12,8,1]
  const view=film?pose(t,[0,body],[1.15,body],[2.58,[-1.7,0,1,12,10,-33,12,1]],[3.89,full],[5.94,apart],[6.93,apart],[9.21,[.33,-2.22,0,5.8,3.48,-7,9,1]],[10.11,[.33,-2.22,0,5.8,3.48,-7,9,1]],[11.85,[0,1.89,0,4.31,4.81,-13,7,1]],[13.4,full],[14.12,full],[15.49,macro],[16.89,macro],[18.78,side]):side
  return {view,read:`Q气 = ${amount?'−':''}${amount}   /   Q载 = ${amount?'+':''}${amount} kJ`,pull,slide,amount}
 }
}

export const devices={
 model:'flow',title:'绝热设备对比',en:'ADIABATIC DEVICES',fig:'02 / 12',duration:12,
 stops:[[0,'涡轮机','忽略动能变化，物料对外输出轴功。焓的降低补偿了轴功输出。'],[4.13,'节流阀','阀芯留下局部狭窄通道。无轴功，进出口动能差可忽略，节流前后等焓。'],[8.3,'喷嘴','收缩流道中，物料的焓降转化为动能增加。喷嘴没有输出轴功。']],
 key:'按本幕 1 kg 物料的比较量计算，忽略位差。橙点提示流向，间距不用于读出速度。',
 render(r,d,c){
  const t=c.time,z=c.S.t19??24
  show(r,['frame','rotor','valve','nozzle'])
  r.at('valve',0,-7.6,0);r.at('nozzle',0,-14.2,0);runner(r,t*1.46)
  d.line(getBore(c.stream),t*.184,27,.077,0,1,.004)
  const valve=path([[-3.79,-7.61,0],[-.88,-7.61,0],[-.44,-7.66,0],[-.24,-7.64,.28],[-.036,-7.64,.37],[.203,-7.64,.36],[.64,-7.64,.13],[1.22,-7.61,0],[3.8,-7.61,0]])
  d.line(valve,t*.38,17,.094,0,1,.007)
  for(let j=0;j<3;j++){
   const bore=v=>[mix(-3.9,2.08,v),-14.2+(j-1)*(.53-.379*ease(v,.16,.78)),0]
   d.line(bore,t*.38+j*.063,13,.083,j===1?0:1,1,.005)
  }
  const disc=[2.2,-1.27,0,4.72,3.32,20,11,1],v=[0,-7.48,0,9.25,4.66,-17,11,1],n=[-.58,-14.21,.04,8,4,19,7,1]
  const view=pose(t,[0,disc],[2.36,disc],[4.14,v],[5.62,v],[6.74,[0,-7.1,.16,5.44,4,-12,17,1]],[8.36,n],[9.68,n],[12,[-.85,-14.2,.03,7.64,3.91,0,0,0]])
  const mode=t<4.13?0:t<8.3?1:2
  return {view,read:[`W轴 = −${z}   /   ΔH = −${z} kJ`,'W轴 = 0   /   ΔH = 0',`ΔEk = +${z}   /   ΔH = −${z} kJ`][mode]}
 }
}
