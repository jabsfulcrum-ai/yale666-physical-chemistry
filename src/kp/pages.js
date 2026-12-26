const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KP,modes=["30°","90°","150°"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'质心系　/　峰位 '+z.center+'°　/　宽度参数 20°')
}
function lab(){
 return box(status('观察','分子束角分布仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="分子束角分布仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','模拟散射峰的位置')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'探测角从零至一百八十度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('各档取单位峰高的假想高斯角分布，刻度均为角度。只练习读图，不代表实测微分截面。'))
}

const predictions=[["相同总反应能否包含不同的态到态通道？","能","初末态量子数可不同。",4],["能用一处探测角的弱信号断定所有方向都无产物吗？","不能","角分布可能高度不均匀。",7],["能从两段核间距随时间的变化识别换键吗？","能","看最终哪一段仍在有限范围振动。",11]]
const quizzes=[["入射交叉角就等于产物散射角。",false,"前者指定碰撞条件，后者来自产物探测。",5],["图 11.16.1 中轨迹一和三进入产物区。",true,"二和四折返。",10],["普通反应器中的宏观速率常数包含微观通道的统计贡献。",true,"要先求和，再按初态分布平均。",12]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["基态入射","振动激发","转动激发"]);;show(flow(COPY[p-1].title,["选择反应物初态","发生一次碰撞","识别产物末态","统计该通道"],n),["A + BC(v,j) → AB(v′,j′) + C",(['v = 0，j = 0','v = 1，j = 0','v = 0，j = 1'][i]),"v′、j′ 标记产物","通道速率常数 k初→末"],["指定量子态。","初态示例。","末态可多种。","分别记录。"]);break}
 case 5:{value("交叉角 / °");const f=x=>Math.sqrt(2-2*Math.cos(x*Math.PI/180)),g=graph('等速双束','交叉角 / °','相对速率 / 束速',0,180,0,2);show(g.draw(g.series(f)+g.point(i,f(i)),'两束各自速率均取一'),["g² = v₁² + v₂² − 2v₁v₂ cos α",('g = '+fm(f(i),4)),"E相对 = μg²/2",('相对能量除以 μ 为 '+fm(f(i)**2/2,4))],["速度矢量相减。","取平方根。","μ 为约化质量。","相对单位。"]);break}
 case 6:{options(...["入射","碰撞","探测"]);;show(flow(COPY[p-1].title,["选择初态与速度","固定两束夹角","在交叉区相遇","测产物速度、角度和末态"],n),[(['标记 A 和 BC','发生散射或换键','记录出射产物'][i]),"初态能量已知","测量出射平动","再辨认内能分配"],["对应装置不同环节。","选态有分辨率限制。","需知道质量。","光谱区分量子态。"]);break}
 case 7:{options(...["前向","侧向","后向"]);const a=[30,90,150][i];show(angleP(a,90),[('峰位 '+a+'°'),"探测器固定 90°",('偏角 '+(90-a)+'°'),('读数 '+fm(intP(90,a),4))],["峰高为一。","同一方向。","相对峰位。","没有绝对标定。"]);break}
 case 8:{value("探测角 / °");;show(angleP(90,i),["θ₀ = 90°，σ = 20°",('偏角除以 σ 为 '+fm((i-90)/20,2)),"I = exp[−(θ − θ₀)²/(2σ²)]",('相对强度 '+fm(intP(i,90),5))],["固定宽度。","无量纲化。","取指数。","对照装置。"]);break}
 case 9:{value("时间位置 / %");const a=pairP(0,i/100);show(mapP(0,i/100),[('横坐标 r_AB = '+fm(a[0],3)),('纵坐标 r_BC = '+fm(a[1],3)),(i<45?'进入反应区':i>60?'移向产物区':'换键附近'),"入口右下，出口左上"],["新键距离。","原键距离。","看橙点位置。","相对单位。"]);break}
 case 10:{options(...["轨迹一","轨迹二","轨迹三","轨迹四"]);;show(mapP(i,.98),[(i<2?'图 a 的路径':'图 b 的路径'),"入口为 A + BC",(i%2?'没有通过鞍区':'通过鞍区'),(i%2?'返回 A + BC':'生成 AB + C')],["对照两类。","入口一致。","看运动方向。","比较终点。"]);break}
 case 11:{value("时间位置 / %");const a=pairP(0,i/100);show(clockP(0,i/100),[('相对时间 '+fm(i/100,2)),('r_AB = '+fm(a[0],3)),('r_BC = '+fm(a[1],3)),(i<50?'关注 BC 的振动':'关注 AB 的振动')],["同时读两线。","橙色。","深色。","看束缚与分离。"]);break}
 case 12:{value("初态一比例");const b=2*i+5*(1-i);show(bars('两类初态',['初态一','初态二','平均'],[2,5,b],5,'相对速率常数',2),["kᵢ = Σⱼ kᵢ→ⱼ",('初态一贡献 '+fm(2*i,2)),('初态二贡献 '+fm(5*(1-i),2)),('加权和 '+fm(b,2))],["同一初态的不同末态相加。","权重乘二。","剩余权重乘五。","权重总和为一。"]);break}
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
