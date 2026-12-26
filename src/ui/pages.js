const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=UI,modes=["机械70%","二级95%","静电99%"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'入口 '+fm(z.M,1)+' mg　/　效率设定 '+fm(z.eff*100,0)+'%')
}
function lab(){
 return box(status('观察','除尘效率比较仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="除尘效率比较仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择示例总效率')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'累计粉尘输入量')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('左侧始终为静电除尘剖面，切换仅比较总效率。点数取整，两把质量尺用未取整值计算。'))
}

const predictions=[["云也能归入气溶胶吗？","能","微小的水滴或冰晶分散在空气中。",4],["在斯托克斯区，减小同种小球的粒径能让它沉得更慢吗？","能","介质不变时，沉降终速正比于直径的平方。",7],["捕集率从 95% 提到 99%，能说排出量只降了 4% 吗？","不能","入口不变时，排出份额从 5% 降到 1%，排出量减少了 80%。",13]]
const quizzes=[["所有细尘都容易被水湿润。",false,"表面吸附与接触条件都会影响。",6],["同号电荷通常阻碍颗粒靠近。",true,"静电排斥使聚集更难。",8],["三档效率都描述左侧同一设备的实测工况。",false,"结构仅示意静电除尘。",12]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["雾","粉尘","混合气"]);;show(flow(COPY[p-1].title,["气体连续",(['含微小液滴','含固体微粒','分子均匀混合'][i]),(i===2?'没有独立分散相':'存在相界面'),(i===2?'均相系统':'气溶胶')],n),[(['液体','固体','气体'][i]),(i===2?'分子混合':'分散在气体中'),(i===2?'无颗粒相':'有颗粒相'),(['云雾','扬尘','均匀混合气'][i])],["看物态。","再看介质。","检查界面。","均相气体不算。"]);break}
 case 5:{options(...["尘埃","尘雾","尘云"]);;show(flow(COPY[p-1].title,["静止空气",(['粒子较粗','颗粒较小','微细颗粒'][i]),(['观察加速段','近似匀速沉降','布朗运动显著'][i]),(['尘埃','尘雾','尘云'][i])],n),[(['约 10 至 100 μm','约 0.25 至 10 μm','约 0.1 μm 以下'][i]),(['重力沉降明显','常可估算终速','长期悬浮'][i]),"实际形状不规则","空气扰动改变结果"],["按教材分类。","比较主要行为。","不能只凭尺寸。","静止空气是参照。"]);break}
 case 6:{options(...["接触前","接触后"]);;show(flow(COPY[p-1].title,["悬浮尘粒和水滴",(i?'观察吸附气膜':'观察绕流'),(i?'判断水能否铺展':'能否碰到液滴'),"捕集还需保持附着"],n),[(i?'气膜影响润湿':'绕流影响接触'),"粒径与表面性质有影响","还要考虑接触时间","两步均需考虑"],["区分环节。","不是单一因素。","短暂接触可能不足。","水雾不能无条件捕集。"]);break}
 case 7:{options(...["1μm","5μm","10μm"]);const v=[.284,7.1,28.4][i];show(airUI(i),["u = 2r²(ρ − ρ₀)g/(9η)","ρ₀ 远小于 ρ",('表列 '+v+' m/h'),('静止空气一小时约 '+v+' m')],["η 为空气黏度。","小球稳态近似。","按表中三档。","理想均匀空间，无地面截断。"]);break}
 case 8:{options(...["铁矿尘","石英尘","砂岩尘"]);const a=[[54.3,36.4,9.3],[42.5,53.1,4.4],[54.7,40.2,5.1]][i];show(bars('实验室观测',['带正电','带负电','不带电'],a,60,'粒子数占比 / %',1,0),[('带正电 '+a[0]+'%'),('带负电 '+a[1]+'%'),('不带电 '+a[2]+'%'),('带电合计 '+fm(a[0]+a[1],1)+'%')],["表 12.9.2。","按数量分类。","检查三组之和。","粒数占比不等于电荷量。"]);break}
 case 9:{options(...["微细烟粒","大雾滴"]);;show(flow(COPY[p-1].title,["比较粒径和光波长",(i?'尺寸相当或更大':'尺寸远小于波长'),(i?'需考虑更一般散射':'可看瑞利近似'),(i?'常见乳白色':'短波散射更强')],n),[(i?'d 不远小于 λ':'d 远小于 λ'),(i?'不套负四次方律':'I ∝ λ⁻⁴'),"散射削弱直接透光","能见度下降"],["先判断尺度。","回顾光学性质。","透射和散射分开。","雾滴组成也有影响。"]);break}
 case 10:{options(...["异号","同号"]);;show(flow(COPY[p-1].title,["颗粒相遇",(i?'静电排斥':'静电吸引'),(i?'较难靠近':'有利靠近'),"若聚大则沉降增强"],n),["先碰撞","再看能否黏附","聚集改变等效粒径","常有利于分离"],["碰撞并非必然凝聚。","表面状态重要。","等效粒径与形状有关。","此处只讨论物理聚集。"]);break}
 case 11:{options(...["荷电","迁移","收集"]);;show(wallUI(i),["气体中产生离子","粉尘获得电荷","电场推动颗粒","收尘极积尘"],["看中心电极。","电荷转移。","方向由电荷与电场决定。","清理沉积物。"]);break}
 case 12:{options(...["机械","二级","静电"]);const z=model.state(i,1);show(balanceUI(i,100),["M = 100 mg",('η = '+100*z.eff+'%'),('捕集 '+fm(z.caught)+' mg'),('排出 '+fm(z.out)+' mg')],["统一入口。","第二档给总效率。","Mη。","无其他损失。"]);break}
 case 13:{value("入口 / mg");;show(bars('两档排出量',['95%','99%'],[.05*i,.01*i],.05*i,'质量 / mg',2,1),[('原排出 '+fm(i*.05)+' mg'),('现排出 '+fm(i*.01)+' mg'),"新 / 原 = 1/5","相对减少 80%"],["固定入口。","同一批粉尘。","用剩余量相除。","入口非零。"]);break}
 case 14:{value("第二级效率 / %");;show(bars('入口 100 mg',['一级留','二级留','出口'],[70,.3*i,30-.3*i],100,'假想串联，质量 / mg',2,1),["一级后余 30 mg",('二级留 '+fm(.3*i)+' mg'),('出口 '+fm(30-.3*i)+' mg'),('总效率 '+fm(70+.3*i)+'%')],["第一级效率固定。","只作用于余量。","入口减去两级捕集量。","独立示例，不等同于第二档设定。"]);break}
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
