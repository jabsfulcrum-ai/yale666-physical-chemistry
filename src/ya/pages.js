const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=YA,modes=["20","30","40"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'活动丝长 50 mm　/　外移 '+fm(z.x,2)+' mm')
}
function lab(){
 return box(status('观察','双面液膜拉伸台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="双面液膜拉伸台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','液膜张力 / (mN/m)')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'活动丝向外移动零至五十毫米')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('三档为假想恒张力液膜。忽略摩擦，准静态拉伸。橙色投影只画一面，面积读数已包含双面。'))
}

const predictions=[["保持体积，把液滴分细能增加总面积吗？","能","总面积与单滴直径成反比。",5],["保持长度和张力，拉远活动丝能增大平衡拉力吗？","不能","拉力只由总长度与张力决定。",7],["面积不变，界面贡献还能降低吗？","能","吸附可降低张力。",13]]
const quizzes=[["液膜新增总面积为 l 乘位移。",false,"前后两面都增加面积。",8],["毫牛每米和毫焦每平方米等大。",true,"焦耳等于牛顿米。",9],["不同气氛中的固体表面数据总能互换。",false,"应核对气氛与晶面。",16]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["气液","液液","固液"]);;show(flow(COPY[p-1].title,[(['水和空气','水和正己烷','水和玻璃'][i]),"有限厚度","几何分界面","单位质量的面积"],n),[(['气液','液液','固液'][i]),"Aₛ 为总面积","aₛ = Aₛ/m","单位 m²/kg"],["认清两相。","包括孔内。","质量作分母。","还常用平方米每克。"]);break}
 case 5:{value("缩小的十进次数");const g=graph('等体积分散','lg(原直径/新直径)','lg(面积比)',0,6,0,6,6,3);show(g.draw(g.series(x=>x)+g.point(i,i),'每档总面积增至十倍'),[('直径比 10^−'+i),('滴数 10^'+3*i),('面积比 10^'+i),(fm(Math.PI*1e-4*10**i,6)+' m²')],["原滴直径一厘米。","体积正比于直径立方。","单滴面积按直径平方减小。","十纳米时面积约 314.16 平方米。"]);break}
 case 6:{options(...["内部","界面"]);;show(fluidA(i),[(i?'气侧邻居少':'周围均匀'),(i?'吸引偏向液内':'平均吸引抵消'),"扩展表面需要做功","表面有收缩趋势"],["比较两处。","只示意吸引。","形成新界面需要能量。","张力沿切向。"]);break}
 case 7:{options(...["20","30","40"]);const g=20+10*i;show(bars('每面及总拉力',['前','后','总'],[g/20,g/20,g/10],4,'活动丝长 50 mm，单位 mN',2),[('γ = '+g+' mN/m'),"l = 0.05 m","F = 2γl",(fm(g/10)+' mN')],["两面相同。","换算长度。","同向相加。","外力与合力反向。"]);break}
 case 8:{value("位移 / mm");;show(filmA(i/50),["δW′ = F dx","δW′ = 2γl dx","dAₛ = 2l dx",('增面 '+i+' cm²')],["克服张力。","代入拉力。","两面同时增加。","丝长五厘米。"]);break}
 case 9:{value("张力 / mN每米");const g=graph('恒张力拉伸','面积增量 / cm²','功 / μJ',0,50,0,400,5,4);show(g.draw(g.series(x=>i*x/10)+g.point(25,i*2.5),'橙点为总面积增加 25 cm²'),["γ = δW′/dAₛ","1 J = 1 N m","1 mJ/m² = 1 mN/m",('W′ = '+fm(i*2.5,1)+' μJ')],["两面总和。","力乘位移。","同除以面积。","位移二十五毫米时的功。"]);break}
 case 10:{options(...["恒张力","变张力"]);;show(flow(COPY[p-1].title,["恒温恒压","各相组成量固定","仅有可逆界面功","对面积积分"],n),["δW′ = dG","dG = γ dAₛ","γ = ∂G/∂Aₛ",(i?'ΔG = ∫γ dAₛ':'ΔG = γ ΔAₛ')],["只计非体积功。","用张力表示。","各相物质的量、温压固定。","变张力保留积分。"]);break}
 case 11:{options(...["G","U","H","A"]);;show(flow(COPY[p-1].title,["固定各相物质的量","再固定两个自然变量","保留面积项","读取系数"],n),[(['dG = −S dT + V dp + C + γdAₛ','dU = T dS − p dV + C + γdAₛ','dH = T dS + V dp + C + γdAₛ','dA = −S dT − p dV + C + γdAₛ'][i]),"C = Σ μᵢ dnᵢ = 0",('固定 '+['T、p','S、V','S、p','T、V'][i]),('γ = ∂'+['G','U','H','A'][i]+'/∂Aₛ')],["各相温度压力相同。","遍及各相。","按函数选择。","对面积求偏导。"]);break}
 case 12:{value("面积 / m²");const g=graph('过剩量','面积 / m²','Gˢ / mJ',0,5,0,200,5,4);show(g.draw(g.series(x=>40*x)+g.point(i,40*i),'γ = 40 mN/m'),["G = Σ μᵢ nᵢ","G′ = G + γAₛ","Gˢ = G′ − G",(fm(40*i,1)+' mJ')],["体相。","加入界面。","相减。","与面积成正比。"]);break}
 case 13:{options(...["只减面积","只减张力","同时减半"]);const a=i===1?1:.5,b=i===0?40:20;show(bars('界面过剩吉布斯函数',['初态','终态'],[40,a*b],40,'单位 mJ',1),["Gˢ = γAₛ","dGˢ = γ dAₛ + Aₛ dγ",('终态 '+b+' × '+a+' mJ'),('ΔGˢ = '+(a*b-40)+' mJ')],["纯物质。","乘积微分。","有限变化按乘积作差。","只反映界面贡献。"]);break}
 case 14:{value("液滴数");const f=x=>x**(-1/3),g=graph('合并后的面积','等大液滴数','终态 / 初态',1,64,0,1,3,4);show(g.draw(g.series(f)+g.point(i,f(i)),'忽略蒸发'),["R³ = n r³","A₂/A₁ = R²/(nr²)","A₂/A₁ = n⁻¹ᐟ³",('面积比 '+fm(f(i),4))],["体积守恒。","比较球面积。","代入半径比。","八滴合一时减半。"]);break}
 case 15:{value("表中序号");const a=liquidsA[i-1];show(tabA(liquidsA,i-1),[(a[0]),('温度 '+a[1]+' °C'),('γ = '+a[2]+' mN/m'),('每平方米 '+a[2]+' mJ')],["核对样品。","盐和金属处于液态。","测量值。","单位面积可逆功。"]);break}
 case 16:{value("表中序号");const a=solidsA[i-1];show(tabA(solidsA,i-1),[(a[0]),(a[1]+' °C'),(['铜蒸气','气氛未列','真空','气氛未列','气氛未列','真空','气氛未列','真空','石英指定晶面'][i-1]),('γ = '+(i===4?'52 ± 7':i===5?'120 ± 10':a[2])+' mN/m')],["按原表顺序。","核对温度。","未列时保留空缺。","苯和冰有不确定度。"]);break}
 case 17:{value("另一相序号");const a=['正己烷','正辛烷','四氯化碳','正辛醇','苯','汞'],v=[51.1,50.8,45.1,8.5,35,375];show(bars('与水的界面张力',a,v,375,'20 °C　/　mN/m',1,i-1),["第一相为水",(a[i-1]),('γ = '+v[i-1]+' mN/m'),('同面积功比 '+fm(v[i-1]/8.5,2))],["固定一侧。","改换另一侧。","液液界面。","水和正辛醇作参照。"]);break}
 case 18:{value("液体序号");const a=tempA[i-1],p=a.slice(1),g=graph(a[0],'温度 / °C','γ / (mN/m)',0,100,0,80,5,4),xy=p.map((x,j)=>[g.X(20*j),g.Y(x)]);show(g.draw(curve(xy)+xy.map(([x,y])=>dot(x,y,4,signal,0)).join(''),'只连接有数据的点'),[('0 °C 时 '+p[0]+' mN/m'),('80 °C 时 '+p[4]+' mN/m'),"γ = γ₀(1 − T/T_c)ⁿ","临界点 γ 趋近零"],["起点。","共同温度范围。","纯液体经验式。","两相不再可分。"]);break}
 case 19:{options(...["水","四氯化碳"]);const a=i?26.9:72.75,b=i?25.8:71.8;show(bars('不同压力下的表面张力',['低压','高压'],[a,b],80,'20 °C　/　mN/m',2),[('101.325 kPa 时 '+a),('1 MPa 时 '+b),('Δγ = '+fm(b-a)+' mN/m'),"还需考虑溶解"],["空气为气相。","影响两相。","本例下降。","不能只凭气相密度判断。"]);break}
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
