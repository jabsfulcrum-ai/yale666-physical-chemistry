const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=OB,modes=["空杯", "样品甲", "样品乙"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'理想量热器　/　橙色随温升增加')
}
function lab(){
 return box(status('观察','电热量热器',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="电热量热器"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','同一只杯子')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'输入电能占 600 J 的比例')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('半程输入 300 J。锁定后换样品。空杯包含容器及附件。橙点示意温升，未模拟分子速率。'))
}

const predictions=[
 ['只测一个温升，能求出样品的热容吗？','不能','需要输入能量和空杯的信息。',8],
 ['若只有装样品时散热，忽略它能使估计偏大吗？','能','温升偏低，反算总热容偏高。',10],
 ['只用能量守恒，能判断热传递的自发方向吗？','不能','判断方向要用第二定律。',4]
]
const quizzes=[
 ['一次测得温升为零、输入为零，就可以确定空杯的热容。',false,'零除以零不能定值。',7],
 ['总热容为 300 J/K，杯为 100 J/K，样品热容为 200 J/K。',true,'两者共同升温且能量相加。',9],
 ['多次重复测量求平均，一定可以消除散热偏差。',false,'单向散热带来系统偏差。',10]
]
const controlsByScene={4:'chapter',5:'boundary',6:'assume',7:'energy',8:'energy',9:'energy',10:'loss'}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{
 options('加热','热传递','化学反应')
 const a=[['加热一杯水','给定温升','求所需能量','第一定律'],['冷热物体接触','给出两边温度','判断自发方向','第二定律'],['反应能走多远','给定条件','寻找平衡限度','第二定律']][i]
 show(questions(i,n),a,['先描述对象。','圈出条件。','明确究竟要求什么。','第二章以能量为主线，第三章以方向和限度为主线。']);break}
 case 5:{
 options('只取样品','整套装置')
 const a=i?['系统含加热器','电流穿过边界','电功输入','内能增加']:['系统只含样品','加热器在外部','热量传入','内能增加']
 show(boundary(i,n),a,['本例固定体积，忽略系统整体运动。','先看能量从哪里来。','同一过程，边界不同，传递方式也随之改变。','空杯也吸收能量，两个系统内能的改变量不同。']);break}
 case 6:{
 options('温度不匀','热容变化','存在散热')
 const a=[['温度均匀','用一个温升','撤去假设','先等到热平衡'],['热容恒定','E = C ΔT','撤去假设','分段求和或积分'],['无热损失','输入全部留下','撤去假设','扣除散热']][i]
 show(assumptions(i,n),a,['先说明简化条件。','根据假设写结果。','思考现实装置可能偏离哪一步。','建模后要主动检查模型适用范围。']);break}
 case 7:case 8:case 9:{
 value('输入电能 / J')
 const m=p-7,z=model.state(m,i/600),E=fm(i,1),t=fm(z.dT,4)
 const a=m===0?['输入 '+E+' J','ΔT = '+t+' K','C_0 = E / ΔT',i?'C_0 = 100 J/K':'0 / 0　无法标定']:
 ['E = '+E+' J','ΔT = '+t+' K',i?'总热容 '+z.C+' J/K':'0 / 0　无法反推',i?'样品 '+(z.C-100)+' J/K':'请给非零输入']
 const note=m?['模拟不同装样条件，电能设置跨幕保留。','共同温升用全精度参与计算。',i?'输入除以温升得到整体热容。':'零输入没有给出有效的测量点。',i?(m===1?'整体减去空杯的 100 J/K。':'反代检验，样品与空杯的热容之和乘温升应等于输入。'):'将电能调到大于零，再核对。']:['橙线表示空杯标定。','温升等于末温减初温。','理想直线经过原点，斜率的倒数是热容。',i?'改变电能，检查热容是否保持不变。':'只观察原点不能区分不同的斜率。']
 show(m===1?allocation(i,m):calib(i,m),a,note);break}
 case 10:{
 value('散热占输入的百分比')
 const z=300*(1-i/100),dT=z/200,c=300/dT-100
 show(allocation(300,1,i/100),['流失 '+fm(3*i,1)+' J','留下 '+fm(z,1)+' J','实际温升 '+fm(dT,4)+' K','反算样品 '+fm(c,2)+' J/K'],['独立实验，空杯标定准确。','先从 300 J 中扣除流失。','甲与杯的真实总热容为 200 J/K。',i?'误用 300 J 除以温升，再扣空杯，结果超过 100 J/K。':'没有损失时，结果恰好等于真实热容。']);break}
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
 const pretty=s=>s.replace(/_([A-Za-z0-9]+)/g,'<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=row.split(/([A-Za-zα-ωΑ-Ω]+(?:_[A-Za-z0-9]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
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
