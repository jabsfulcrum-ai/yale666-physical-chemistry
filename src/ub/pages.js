const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=UB,modes=["450nm","550nm","650nm"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'波长 '+z.lambda+' nm　/　以 550 nm、90° 的散射为 1')
}
function lab(){
 return box(status('观察','丁铎尔散射光度台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="丁铎尔散射光度台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择入射波长')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'探头与入射光的夹角')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('只读散射分量，排除直射光。橙色标记始终表示读数，与所选波长无关。'))
}

const predictions=[["非偏振光照射时，直角方向的瑞利散射能比正前方强吗？","不能","直角处的角因子最小，只有正前方的一半。",6],["在瑞利散射条件下，缩短波长能增强散射吗？","能","其他条件不变，散射强度与波长的四次方成反比。",7],["能把亮点直径当作粒径吗？","不能","亮点是散射光形成的像。",11]]
const quizzes=[["只把观察距离增至两倍，强度减半。",false,"按距离平方反比衰减。",8],["同一材料、粒径和光路下，稀溶胶数浓度加倍，散射加倍。",true,"独立粒子的散射贡献相加。",10],["球粒子质量变成八倍，等密度下半径加倍。",true,"质量与半径三次方成正比。",12]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["前方","侧方"]);;show(opticUB(i*90),[(i?'α = 90°':'α = 0°'),"照明粒子","粒子发出次级波",(i?'侧方见散射':'前方混有透射光')],["认准入射方向。","电场使电子受迫振动。","频率与入射光相同。","避开直射光便于观察。"]);break}
 case 5:{options(...["10nm","100nm","500nm"]);const d=[10,100,500][i];show(bars('粒径相对于波长',['10 nm','100 nm','500 nm'],[10/550,100/550,500/550],1,'λ = 550 nm，横条为 d/λ',3,i),["λ = 550 nm",('d = '+d+' nm'),('d / λ = '+fm(d/550,3)),(['远小于波长','需核对误差','不能作点源'][i])],["同一束光。","改变颗粒直径。","比较同单位长度。","还要检查样品是否足够稀。"]);break}
 case 6:{value("角度 / °");const c=Math.cos(i*Math.PI/180);show(scatterUB(1,i),[('α = '+i+'°'),('cos α = '+fm(c,3)),"I / I₉₀ = 1 + cos²α",('强度比 '+fm(1+c*c,3))],["保持波长不变。","余弦有正负。","平方项不小于零。","最小为一，最大为二。"]);break}
 case 7:{options(...["450nm","550nm","650nm"]);const z=model.state(i,.5);show(scatterUB(i,90),[('λ = '+z.lambda+' nm'),"I ∝ 1/λ⁴","I / I参考 = (550/λ)⁴",('相对强度 '+fm(z.I,3))],["保留同一光路。","瑞利波长项。","参考值为 550 nm 直角散射。","这里的波长用 nm 的数值。"]);break}
 case 8:{options(...["体积倍增","距离倍增","质量固定"]);const v=i===1?1:2,l=i===1?2:1,c=i===2?.5:1;show(bars('相对原值',['V','l','C','I'],[v,l,c,c*v*v/l/l],4,'只改变所列因素',2,3),["I ∝ CV²/l²",('V 比 '+v+'，l 比 '+l),('C 比 '+c),('光强比 '+c*v*v/l/l)],["固定材质和波长。","单粒体积和距离。","最后一档保持 CV。","逐项相乘。"]);break}
 case 9:{value("折射率 n");const f=x=>((x*x-1.33**2)/(x*x+2*1.33**2))**2,g=graph('折射率因子','n','F²',1.33,1.73,0,.04);show(g.draw(g.series(f)+g.point(i,f(i)),'介质折射率固定为 1.33'),["F = (n² − n₀²)/(n² + 2n₀²)",('F² = '+fm(f(i),5)),"B = 9π²V²CI₀ / (2λ⁴l²)","I = BF²(1 + cos²α)"],["先算光学反差。","振幅因子取平方。","收集其他常数，I₀ 是入射强度。","还原式 12.2.1。"]);break}
 case 10:{value("强度比");;show(bars('标样和未知样',['标样','未知'],[1,i],2,'相对数浓度',2,1),["I₁ / I₂ = C₁ / C₂",('I₁ / I₂ = '+fm(i)),"C₂ = 10¹⁵ m⁻³",('C₁ = '+fm(i)+' × 10¹⁵ m⁻³')],["其余因子相消。","示例测得的比值。","标样数浓度。","检查是否仍在稀区。"]);break}
 case 11:{value("视野点数");;show(fieldUB(i),[('N = '+i),"观察体积 10⁻¹⁵ m³","C = N / V观",('C = '+i+' × 10¹⁵ m⁻³')],["假定全部可见。","已标定的体积。","亮点分开计。","实际需平均多个视野。"]);break}
 case 12:{value("视野点数");const m=.001/(i*1e15),r=Math.cbrt(3*m/(8000*Math.PI));show(fieldUB(i),["m = ρᴮ / C",('m = '+fm(m*1e20,3)+' × 10⁻²⁰ kg'),"4πr³ρ / 3 = m",('r = '+fm(r*1e9,2)+' nm')],["沿用上一幕视野体积。","质量浓度固定。","材料密度与质量浓度要分开。","等体积球近似。"]);break}
 case 13:{options(...["球状","片状","棒状"]);;show(flow(COPY[p-1].title,["保持照明不变","选定一个观察方向","粒子自行转动",(i?'亮度可能起伏':'理想球亮度不随取向变')],n),[(['球形','片状','棒状'][i]),"比较转动前后",(i?'光学响应可改变':'各取向等价'),"需进一步成像确认"],["保持同一粒子。","比较自身转动。","避免把位置变化当作形状变化。","散射只给出线索。"]);break}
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
