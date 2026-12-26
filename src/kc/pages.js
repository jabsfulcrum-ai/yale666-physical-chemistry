const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KC,modes=["分压","对数","倒数"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:z.read)
}
function lab(){
 return box(status('观察','二聚反应判级仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="二聚反应判级仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择拟合量')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'逐点扫描记录')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('236 ℃ 恒容二聚，三档共用表 11.3.1 的十一组数据。拟合保留截距。'))
}

const predictions=[["一组数据能试多个级数吗？","能","分别检查积分形式。",5],["两个点能证明线性吗？","不能","应观察整个区间。",7],["一次实验能读出多组半衰期吗？","能","起点可以重新选取。",9]]
const quizzes=[["总压可以直接当丁二烯分压。",false,"产物也有分压。",4],["半衰期对初始浓度的双对数斜率是 1−n。",true,"来自幂函数。",8],["隔离法要求其他组分大量过量。",true,"使其浓度近乎不变。",13]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{value("测点序号");const p=pkc[i],z=(84.25-p)/2;show(bars('分压与总压',['A','产物','总压'],[p,z,p+z],90,'单位 kPa',2,0),["2A → Z","pZ = (p₀ − pA)/2","pA = 2p − p₀",('pA = '+fm(p)+' kPa')],["恒温恒容。","从计量得到。","代入总压方程。",('时间 '+tkc[i]+' min。')]);break}
 case 5:{options(...["零级","半级","一级","二级"]);;show(fitKC(i),[(['pA','√pA','ln pA','1/pA'][i]),"拟合 y = a + bt",(['b = −k','b = −k/2','b = −k','b = k'][i]),(i===3?'倒数最接近直线':'检查残差弯曲趋势')],["浓度基准改为分压。","保留截距。","图中倒数放大一百倍。","比较全部测点。"]);break}
 case 6:{options(...["消耗","反应进度"]);const k=regKC(tkc,pkc.map(p=>1/p)).s;show(fitKC(3),["−pA′ = kₐ pA²","1/pA = 1/pA₀ + kₐt",('kₐ = '+fm(k,7)),('所选常数 '+fm(k/(1+i),8))],["二级模型。","比较一次项。","按 kPa 和 min 计。","核对是否除以二。"]);break}
 case 7:{options(...["开头","全程"]);const j=i?10:3;show(fitKC(0,j+1),[('末时刻 '+tkc[j]+' min'),('剩余分压 '+pkc[j]+' kPa'),"x = 1 − pA/pA₀",('转化 '+fm(100*(1-pkc[j]/84.25))+'%')],["先看零级拟合。","分压按计量换算。","用反应物的比。","观察曲率。"]);break}
 case 8:{options(...["零级","一级","二级"]);;show(flow(COPY[p-1].title,["一般幂次反应","取半衰期","对两边取对数","由斜率求级数"],n),["t₁/₂ ∝ c₀^(1−n)","ln t₁/₂ = C + (1−n) ln c₀",('斜率 '+(1-i)),"n = 1 − 斜率"],["一级单独取极限。","单位须一致。","固定 k。","两组数据也可取对数差之比。"]);break}
 case 9:{options(...["84.25 kPa","70 kPa"]);const x=i?13.81:0,y=i?98.48:68.59;show(bars('计时起止',['开始','结束','间隔'],[x,y,y-x],100,'单位 min',2,2),[('初压 '+(i?70:84.25)+' kPa'),('终压 '+(i?35:42.125)+' kPa'),"t₁/₂ = t₂ − t₁",('半衰期 '+fm(y-x)+' min')],["平滑读图。","压力减半。","取两个时刻之差。","初压降低后所需时间变长。"]);break}
 case 10:{value("表中行号");;show(halfKC(i-1),[('初压 '+halfdataKC[0][i-1]+' kPa'),('时长 '+halfdataKC[1][i-1]+' min'),"1 − n ≈ −1.09","n ≈ 2.09"],["以列值复算。","两轴均取对数。","斜率约为负一。","与积分拟合相互核对。"]);break}
 case 11:{options(...["低","中","高"]);const a=i+1,g=graph('起点切线','时间示意','浓度',0,2,0,3,4,3);show(g.draw(g.series(t=>a/(1+a*t))+line(g.X(0),g.Y(a),g.X(1/a),g.Y(0),2,'5 3',signal),'虚线斜率为起始导数'),["c = a/(1 + at)","c′ = −c²",('初始浓度 '+a),('初速 '+a*a)],["取一致相对单位。","对时间求导。","仅改变一个初值。","消耗速率取正。"]);break}
 case 12:{options(...["半级","一级","二级"]);const r=[Math.SQRT2,2,4][i];show(bars('初速比较',['实验一','实验二'],[1,r],4,'初始浓度比二',3,1),["v₀ = K cA₀ⁿ","ln v₀ = ln K + n ln cA₀",('速率比 '+fm(r,4)),('n = '+fm(Math.log2(r)))],["K 收入不变因子。","斜率为分级数。","固定其他物质。","取两个对数之比。"]);break}
 case 13:{options(...["等量","十倍","百倍"]);const b=10**i;show(bars('B 的相对变化',['初始','结束'],[1,1-.8/b],1,'等计量，A 转化八成',3,1),["v = kAᵃBᵇ",('B 下降 '+fm(80/b)+'%'),"k′ ≈ kB₀ᵇ",(i===2?'可考虑隔离':'先核对误差容许值')],["只用浓度简写。","假设一比一消耗。","要求变化足够小。","再用积分法或半衰期法。"]);break}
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
