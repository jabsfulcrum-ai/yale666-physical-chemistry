const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=UH,modes=["5μm","10μm","20μm"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'粒径 '+z.d+' μm　/　终端速度 '+fm(z.speed,4)+' mm/s')
}
function lab(){
 return box(status('观察','斯托克斯沉降仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="斯托克斯沉降仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择粒子直径')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'沉降时间')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('小球从同一薄层出发，密度差 1320 kg/m³，黏度 0.001 Pa·s。右尺从上向下读，忽略起始加速。'))
}

const predictions=[["球粒匀速沉降时，所受合力还能不为零吗？","不能","重力等于浮力与阻力之和。",6],["在斯托克斯定律适用时，球径加倍能让终速变成四倍吗？","能","球与液体的密度、液体黏度不变时，终速与直径平方成正比。",7],["只读一次天平，能直接求出混合样品中大粒子的含量吗？","不能","尚未全部落完的细粒也会贡献读数。",11]]
const quizzes=[["黏度加倍，等距沉降时间也加倍。",true,"终速减半。",8],["球半径就是装置所选的直径。",false,"半径等于直径的一半。",9],["两个累计截距作差能求区间含量。",true,"再除以最终沉降总量。",13]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["细颗粒","聚大后"]);;show(flow(COPY[p-1].title,["泥沙进入河口","盐类离子改变排斥",(i?'聚集成较大颗粒':'保持细粒分散'),(i?'较易沉积':'沉积较慢')],n),["粗分散系统","固体分散在液体中",(i?'等效粒径增大':'等效粒径较小'),(i?'沉降加快':'沉降较慢')],["分散相是固体。","仍可能带电。","比较同密度近似。","也受河流扰动影响。"]);break}
 case 5:{options(...["刚释放","加速中","匀速"]);;show(forceUH(i),["V = 4πr³/3","重力 ρVg","浮力 ρ₀Vg","阻力 6πηru"],["球体体积。","向下为正。","排开相同体积液体。","与速度方向相反。"]);break}
 case 6:{options(...["半径式","直径式"]);;show(forceUH(2),["ρVg = ρ₀Vg + 6πηru","Δρ = ρ − ρ₀","u = 2r²Δρg/(9η)",(i?'u = d²Δρg/(18η)':'d = 2r')],["合力为零。","扣除介质密度。","代入球体积。","分母相差四倍。"]);break}
 case 7:{options(...["5μm","10μm","20μm"]);const z=model.state(i,1);show(dropUH(i,300),[('d = '+z.d+' μm'),('u = '+fm(z.speed,4)+' mm/s'),"h = ut",('h = '+fm(z.h)+' mm')],["选直径。","取 g 为 9.807 m/s²。","时间三百秒。","比较另两条直线。"]);break}
 case 8:{options(...["一倍黏度","两倍","四倍"]);;show(bars('固定沉距的用时',['一倍','两倍','四倍'],[1,2,4],4,'按首档归一',1,i),[('η 比 '+2**i),('u 比 '+fm(2**(-i))),"t = h/u",('时间比 '+2**i)],["只改黏度。","速度反比。","保持沉距。","用时正比。"]);break}
 case 9:{value("时间 / s");const r=Math.sqrt(9*.001*.1/(2*i*1320*9.807))*1e6;show(inverseUH(i),["u = h/t","r² = 9ηh/(2tΔρg)",('r = '+fm(r,3)+' μm'),('d = '+fm(2*r,3)+' μm')],["沉距 0.1 m。","与装置介质相同。","取正平方根。","半径乘二。"]);break}
 case 10:{value("时间 / min");;show(singleUH(i),["柱高 H","整层走完需 τ = H/u","F = min(t/τ, 1)",('本级已落 '+fm(100*Math.min(i/4,1),1)+'%')],["天平模型另设一柱。","例取四分钟。","起始高度均匀。","全部抵达后封顶。"]);break}
 case 11:{value("时间 / min");const a=partsUH(i);show(contribUH(i),[('粗粒 '+fm(a[0])+' mg'),('中粒 '+fm(a[1])+' mg'),('细粒 '+fm(a[2])+' mg'),('合计 '+fm(totalUH(i))+' mg')],["粗粒总量二十。","中粒总量三十。","细粒总量五十。","只看总量不能分级。"]);break}
 case 12:{options(...["2分钟","6分钟","10分钟"]);const t=[2,6,10][i],s=slopeUH(t);show(massUH(t),["P = P完 + ts","s = dP/dt",('s = '+fm(s)+' mg/min'),('P − ts = '+fm(totalUH(t)-t*s)+' mg')],["分段直线内部。","尚在沉的各级贡献斜率。","当前切点。","读橙线纵截距。"]);break}
 case 13:{options(...["粗粒","中粒","细粒"]);const a=[0,20,50,100];show(massUH([2,6,10][i]),[('前一截距 '+a[i]+' mg'),('后一截距 '+a[i+1]+' mg'),"P总 = 100 mg",('占比 '+(a[i+1]-a[i])+'%')],["首档从零起。","沿时间递增。","统一分母。","三项之和应为百分之百。"]);break}
 case 14:{options(...["稀球粒","易聚集","密度混合"]);;show(flow(COPY[p-1].title,["先看初始分散状态","检查粒子间作用","检查密度与形状",(['可用球粒近似','途中尺寸会变','同速可能不同径'][i])],n),[(['独立沉降','发生聚集','多种材料'][i]),(i===1?'r 随时间变化':'检查球形近似'),(i===2?'Δρ 不统一':'检查密度差'),(i?'不能直接反演':'满足条件才可反演')],["先列假设。","判半径是否恒定。","同速反算需要密度差。","给出结果的适用范围。"]);break}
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
