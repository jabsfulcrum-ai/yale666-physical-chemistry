const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=UF,modes=["石蜡与水","加入油酸","油酸中和后"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'界面张力 '+z.gamma+' mN/m　/　半径 '+fm(z.r)+' μm')
}
function lab(){
 return box(status('观察','乳化界面功测量台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="乳化界面功测量台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','改变油水界面条件')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'液滴由大变小')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('总油量 1 cm³，等径球模型。观察窗显示一滴，双尺读全体面积与 γA，后者只计界面贡献。'))
}

const predictions=[["水包油能用水稀释吗？","能","水是连续相。",5],["油的总体积不变，减小等大球形油滴的半径能增加界面吗？","能","总面积与油滴半径成反比。",7],["看到液滴成团，能断定已经并成大液滴吗？","不能","成团时各滴仍能保留独立的界面。",14]]
const quizzes=[["导电强必为水包油。",false,"离子型乳化剂能干扰。",6],["界面张力减半，固定面积的界面项减半。",true,"直接比较 γA。",9],["颗粒较易被水润湿时倾向稳定水包油。",true,"水侧接触角小于直角时倾向如此。",13]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["水包油","油包水"]);;show(phaseUF(i),[(i?'内相 W':'内相 O'),(i?'外相 O':'外相 W'),(i?'W/O':'O/W'),(i?'油包水':'水包油')],["先找小滴。","外相连通。","分散相在前。","中文先读外相。"]);break}
 case 5:{options(...["油滴染色","背景染色"]);;show(phaseUF(i),["苏丹Ⅲ进入油相",(i?'背景着色':'小滴着色'),(i?'油连续':'水连续'),(i?'可用油稀释':'可用水稀释')],["橙色表示油相。","看颜色位置。","判断外相。","独立检验。"]);break}
 case 6:{options(...["水连续","油连续","含离子剂"]);;show(flow(COPY[p-1].title,["选择相同几何的电极","观察介质是否连通","检查离子来源","配合染色检验"],n),[(['O/W','W/O','W/O 含离子剂'][i]),(i?'油相连通':'水相连通'),(['通常较导电','通常不易导电','也可能导电'][i]),"结合外相判断"],["固定仪器。","判断连续通道。","注意例外。","不用单一证据。"]);break}
 case 7:{value("半径 / μm");;show(areaUF(i),["V = N·4πr³/3","A = N·4πr²","A = 3V/r",('A = '+fm(3/i,3)+' m²')],["等径球。","先求面积和。","消去 N。","油量为 10⁻⁶ m³。"]);break}
 case 8:{options(...["原界面","加油酸","中和后"]);const g=model.state(i,1).gamma;show(energyUF(i,2),[('γ = '+g+' mN/m'),"r = 2 μm","A = 1.5 m²",('γA = '+fm(1.5*g,3)+' mJ')],["同一温度。","固定半径。","油量不变。","只计界面项。"]);break}
 case 9:{value("终半径 / μm");;show(areaUF(i),["A初 = 0.6 m²",('A末 = '+fm(3/i,3)+' m²'),"W = γ(A末 − A初)",('W = '+fm(40.6*(3/i-.6),3)+' mJ')],["初态已有小滴。","固定油体积。","γ 固定为 40.6 mN/m。","终半径五微米时为零。"]);break}
 case 10:{options(...["亲水为主","亲油为主"]);;show(headsUF(i),[(i?'HLB 2 至 6':'HLB 12 至 18'),"亲水头朝水","亲油链朝油",(i?'倾向 W/O':'倾向 O/W')],["经验范围。","看圆点。","看短线。","还取决于配比。"]);break}
 case 11:{options(...["钠皂","钙皂","银皂"]);;show(headsUF(+!!i),[(['Na⁺','Ca²⁺','Ag⁺'][i]),(i?'油相连续倾向':'水相连续倾向'),(i?'W/O':'O/W'),(i===2?'一价皂的反例':'常见情况')],["选乳化剂。","定向吸附。","读外相。","检验经验规则。"]);break}
 case 12:{options(...["双层","界面膜"]);;show(flow(COPY[p-1].title,["乳化剂在界面吸附",(i?'形成保护膜':'形成带电表面'),(i?'膜阻碍破裂':'同号表面排斥'),"并滴机会减少"],n),[(i?'看膜的力学性质':'看液滴表面电荷'),(i?'强度与韧性':'双层排斥'),"阻碍靠近或破膜","提高相对稳定性"],["界面是关键。","作用不同。","可以同时存在。","不保证永远稳定。"]);break}
 case 13:{value("水侧角 / °");;show(wetUF(i),["cos θ = (γᴼˢ − γᵂˢ)/γᴼᵂ",('cos θ = '+fm(Math.cos(i*Math.PI/180),3)),(i===90?'两侧对称':i<90?'易被水润湿':'易被油润湿'),(i===90?'仅凭角度难定':i<90?'倾向 O/W':'倾向 W/O')],["O 油，W 水，S 固体。","从水侧量角。","先比九十度。","还要考虑颗粒形状和覆盖率。"]);break}
 case 14:{options(...["分散","成团","并滴"]);;show(mergeUF(i),["初始四滴",(['相互分离','相互靠近','膜已破裂'][i]),(i===2?'合成一滴':'仍有四个界面'),(i===2?'总面积变小':'总面积近似不变')],["同种内相。","看间距。","看边界。","按球形等体积比较。"]);break}
 case 15:{options(...["替换","反应","物理法"]);;show(flow(COPY[p-1].title,["辨认原有乳化剂",(['替换吸附层','削弱乳化作用','改变分离条件'][i]),"促进液滴合并或分离","检验能否分层"],n),[(['新膜较弱','改变皂的形态','离心或电破乳'][i]),(['置换原界面膜','降低原有保护','促进两相分离'][i]),"加热也可降低黏度","按体系选方法"],["先找稳定原因。","不同配方响应不同。","也可能改变吸附。","避免单看张力。"]);break}
 }
}

const keyFor=p=>controlsByScene[p]
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],title=COPY[p-1].en
 let art,rows,extra,notes
 const show=(graphic,terms,expl)=>{art=graphic;rows=terms;notes=expl}
 const options=(...labels)=>extra='<div class="va-labels">'+choice(labels.map((text,j)=>[j,text]),k,i)+'</div>'
 const value=label=>extra=param(k,label,10**-limits[k][2])
 contents(p,i,n,options,value,show)
 const pretty=s=>s.replace(/\^(νᵢ|Δν|\([^()]+\)|[−+∞0-9-]+)/g,'<sup>$1</sup>').replace(/_([A-Za-z0-9\u4e00-\u9fff]+)/g,'<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=row.split(/(\^(?:νᵢ|Δν|\([^()]+\)|[−+∞0-9-]+)|[A-Za-zα-ωΑ-Ω̂]+(?:_[A-Za-z0-9\u4e00-\u9fff]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   const unit=/^(Pa|kPa|bar|J|kJ|mol|kg|K|m|m³|L|N|W|s|Hz|S|pH|ln|exp|THz)$/.test(v)
   const term=unit?'<span class="u">'+v+'</span>':pretty(v)
   return j===n?seg(v+count,term):term
  }).join('')
  return mathBlock(row.length>19?'<span class="'+(row.length>31?'eq-tiny':row.length>25?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(notes[n]))+controls(p),'ec')
}
