import {clamp,ease,pose} from './system'
import {seed,fract} from './traces'
const volumes=[10,15,15*1.5**1.5,10*1.5**1.5,10]
const display=[.06,-.36,0,12.38,5.64,18.2,14.3,1]
const flat=[0,-.14,0,11.6,4.18,0,0,0]
const contact=[-3.28,.01,0,5.36,3.57,13,9,1]
const open=[-.62,-.07,.34,11.65,6.72,-22,12,1]
const gas=[-.26,-.12,0,6.76,4.04,1,5,.28]
const bounce=u=>1-Math.abs(1-2*fract(u))
export function cylinder(phase){
 phase=clamp(phase,0,4)
 const j=Math.min(3,Math.floor(phase))
 const V=volumes[j]*(volumes[j+1]/volumes[j])**(phase-j)
 const T=j===0?450:j===2?300:(j===1?450:300)*(volumes[j]/V)**(2/3)
 return {phase,V,T,x:-2.5+.145*V}
}
export function transport(t){
 const phase=[5,9.5,14,18.5].reduce((s,a)=>s+clamp((t-a)/3.5),0)
 const hot=ease(t,4,5)-ease(t,8.5,9.5)
 const cold=ease(t,13,14)-ease(t,17.5,18.5)
 return {...cylinder(phase),hot,cold}
}
function sample(d,V,t){
 for(let i=0;i<106;i++){
  const r=.897*Math.sqrt(seed(i*4+1))
  const a=Math.PI*bounce(seed(i*4+2)+t*(.062+.145*seed(i+72)))
  const u=bounce(seed(i*4+3)+t*(.082+.21*seed(i*4+4)))
  d.put([-2.45+(.145*V-.1)*u,r*Math.cos(a),-.042-r*Math.sin(a)],.044+.022*seed(i+99),i%8?1:0,.94)
 }
}
export const carnot={
 model:'carnot',title:'卡诺循环与卡诺定理',en:'CARNOT / REVERSIBLE CYCLE',fig:'03 / 02',duration:24,
 stops:[
  [0,'可逆气缸','两只恒温热源共用左端导热壁。右端活塞杆传递功，刻度从缸底起算。'],
  [1.65,'剖开外套','前半外套和内衬移开，露出气体和活塞。剖开只为观察，侧壁与活塞仍视为绝热。'],
  [4,'热源贴合','上方 450 K 热源移向导热壁。气体也处于 450 K，活塞暂时停在 10 L。'],
  [5,'等温膨胀','气体在 450 K 下从 10 L 膨胀到 15 L。它从高温热源吸热，同时对外做功。'],
  [8.5,'断开热源','上方热源退出。两只热源都离开后，左端也视为绝热。'],
  [9.5,'绝热膨胀','气体继续对外做功，内能减少。温度从 450 K 降至 300 K，体积增至约 27.56 L。'],
  [13,'冷源贴合','下方 300 K 热源移向导热壁。此时气体已经冷却到 300 K。'],
  [14,'等温压缩','外界推动活塞向左，气体向低温热源放热，保持 300 K。体积减至约 18.37 L。'],
  [17.5,'断开冷源','下方热源退出，下一步由外界做功使气体升温。'],
  [18.5,'绝热压缩','外界继续对气体做功，温度回到 450 K，体积回到 10 L。'],
  [22,'回到初态','气体回到初态，内能变化为零。一周净吸热等于气体对外所做的净功。']
 ],
 key:'彩色点标出同一批气体中的少数粒子，运动只作示意。热源切换时暂停活塞。等温换热取温差趋于零的可逆极限。',
 render(r,d,c){
  const film=c.mode==='film',lab=c.mode==='lab',t=c.time
  const state=film?transport(t):lab?cylinder(c.S.phase??0):transport(15)
  const {phase,V,T,x}=state
  // Lab selects the outgoing leg at a shared vertex. Film reserves separate dwells for the slides.
  const reverse=lab&&c.S.scene==='P11'
  const hot=lab?+(reverse?(phase>0&&phase<=1):phase<1):state.hot
  const cold=lab?+(reverse?(phase>2&&phase<=3):(phase>=2&&phase<3)):state.cold
  r.at('piston',x+1.05)
  r.at('hot',.57*hot)
  r.at('cold',.57*cold)
  const u=film?Math.min(t,1+(24-t)*1.5):4
  r.at('jacket',0,10*ease(u,1.91,3.45),2.67*ease(u,1,1.91))
  r.at('liner',0,-10*ease(u,2.97,4),1.69*ease(u,2.06,2.97))
  r.show('jacket',u<3.45)
  r.show('liner',u<4)
  if(u>2.06)sample(d,V,lab?phase*4:film?t:15+c.clock*.45)
  const view=film?pose(t,[0,display],[1,display],[2.2,open],[2.95,open],[4,contact],[4.6,contact],[5.9,gas],[7.9,gas],[9.17,flat],[12.1,flat],[13.35,contact],[13.8,contact],[15,flat],[16.85,flat],[17.96,[-2,.01,0,8.42,4.3,-9,8,1]],[19.18,gas],[21.05,gas],[22.55,open],[23.07,open],[24,display]):lab?flat:display.slice()
  return {view,phase,V,T,x,hot,cold,read:T.toFixed(1)+' K   /   '+V.toFixed(2)+' L'}
 }
}
