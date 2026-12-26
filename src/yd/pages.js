const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=YD,modes=["30","50","70"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'γ = '+fm(z.gamma,0)+' mN/m　/　沾湿功 '+fm(z.Wa,2)+' mJ/m²')
}
function lab(){
 return box(status('观察','接触角测量台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="接触角测量台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','液气表面张力，毫牛每米')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'透过液相读三十至一百五十度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('等体积球冠只演示理想平衡角。拖动是在比较不同表面，不代表一滴液体受外力连续变形。'))
}

const predictions=[["能仅凭小于九十度的接触角认定完全铺展吗？","不能","有限正角对应负铺展系数。",9],["能从一个平衡角和液气张力求浸湿功吗？","能","乘以角的余弦即可。",8],["能把苯的负吸附理解成表面没有苯吗？","不能","负号描述相对体相的亏缺。",17]]
const quizzes=[["铺展过程新增了液气和固液两类界面。",true,"原有固气界面被替换。",9],["直接由张力算出正铺展系数时仍有有限平衡角。",false,"此时界面继续移动，杨氏平衡式失效。",10],["溶液中的朗缪尔式要用初始浓度。",false,"应使用达到吸附平衡时的浓度。",13]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{value("角度 / °");;show(plate('液滴',capPicD(i,60)),["固液界面向内","液气界面作切线","取透过液体的夹角",('θ = '+i+'°')],["找三相交点。","从接触点沿液面走。","注意钝角。","比较两侧轮廓。"]);break}
 case 5:{value("接触角 / °");const f=x=>50*Math.cos(Math.PI*x/180),g=graph('水平分量','θ / °','张力差 / (mN/m)',0,180,-50,50);show(g.draw(g.series(f)+g.point(i,f(i)),'γ = 50 mN/m'),["γₛ = γₛₗ + γ cos θ","γₛ − γₛₗ = γ cos θ",('cos θ = '+fm(f(i)/50,4)),('张力差 '+fm(f(i),2)+' mN/m')],["沿固面平衡。","移项。","钝角时为负。","给出张力差。"]);break}
 case 6:{options(...["减一度","原读数","加一度"]);const a=59+i,x=[59,60,61].map(t=>50*Math.cos(t*Math.PI/180));show(bars('反推张力差',['59°','60°','61°'],x,30,'单位 mN/m',3,i),["γ = 50 mN/m",('θ = '+a+'°'),"Δγ = γ cos θ",('偏差 '+fm(x[i]-25,3)+' mN/m')],["固定液体。","读表。","代入理想式。","以六十度为参照。"]);break}
 case 7:{options(...["六十度","直角","一百二十度"]);const a=60+i*30;show(capD(a),["ΔGₐ = γₛₗ − γₛ − γ","Wₐ = −ΔGₐ","Wₐ = γ(1 + cos θ)",('Wₐ = '+[75,50,25][i]+' mJ/m²')],["形成减消失。","逆向分离。","代入杨氏式。","液气张力取五十毫牛每米。"]);break}
 case 8:{options(...["六十度","直角","一百二十度"]);const a=60+i*30;show(capD(a),["ΔGᵢ = γₛₗ − γₛ","Wᵢ = γₛ − γₛₗ","Wᵢ = γ cos θ",('Wᵢ = '+[25,0,-25][i]+' mJ/m²')],["不新增液气面。","取相反数。","只剩余弦项。","与沾湿功对照。"]);break}
 case 9:{options(...["六十度","直角","一百二十度"]);const a=60+i*30;show(capD(a),["ΔGₛ = γₛₗ + γ − γₛ","S = −ΔGₛ","S = γ(cos θ − 1)",('S = '+[-25,-50,-75][i]+' mJ/m²')],["新增两类面。","判断铺展。","只在平衡时使用。","有限正角不能完全铺展。"]);break}
 case 10:{options(...["不足","临界","超过"]);const x=[40,50,60][i];show(bars('界面张力条件',['张力差','液气'],[x,50],60,'第一项为固气减固液，单位 mN/m',1,0),["γ = 50 mN/m",('γₛ − γₛₗ = '+x+' mN/m'),('S = '+(x-50)+' mJ/m²'),(['θ ≈ 36.87°','θ = 0°，临界','无平衡接触角'][i])],["固定液气张力。","独立指定差值。","直接比较。","临界时没有净驱动力。"]);break}
 case 11:{value("角度 / °");const g=graph('毛细升降','θ / °','高度 / mm',0,180,-16,16),f=x=>2*72*Math.cos(x*Math.PI/180)/9.81;show(g.draw(g.series(f)+g.point(i,f(i)),'半径 1 mm，密度差 1000 kg/m³'),["γ = 72 mN/m","2πrγ cos θ = πr²hΔρg","h = 2γ cos θ/(Δρgr)",('h = '+fm(f(i),2)+' mm')],["取水的示例值。","沿管口求竖直力。","与液柱重力平衡。","负值表示下降。"]);break}
 case 12:{value("浓度 / mmol每升");const x=(10-i)/4;show(bars('溶质去向',['初始','体相','吸附'],[5,.5*i,2*x],5,'单位 mmol',2),["V = 0.5 L，m = 2 g","c₀ = 10 mmol/L","nᵃ = V(c₀ − c)/m",('nᵃ = '+fm(x,3)+' mmol/g')],["体积不变。","浓度差乘体积。","除以质量。","假设无其他损失。"]);break}
 case 13:{value("浓度 / mmol每升");const g=graph('单层吸附','c / (mmol/L)','nᵃ / (mmol/g)',0,10,0,2),f=x=>x/(1+.5*x);show(g.draw(g.series(f)+g.point(i,f(i)),'示例 b = 0.5 L/mmol'),["nₘᵃ = 2 mmol/g","θ = bc/(1 + bc)","nᵃ = nₘᵃθ",('nᵃ = '+fm(f(i),3)+' mmol/g')],["单层容量。","求覆盖率。","按比例折算。","浓度再高也不超过容量。"]);break}
 case 14:{value("指数");const g=graph('经验曲线','相对浓度','相对吸附量',0,10,0,10),f=x=>x**i;show(g.draw(g.series(f)+g.point(5,f(5)),'约定单位下取 k = 1'),["nᵃ = kcⁿ","ln nᵃ = ln k + n ln c",('斜率 n = '+fm(i,1)),('c = 5 时读数 '+fm(f(5),3))],["用规定单位的数值。","浓度大于零。","斜率需拟合。","切勿无限外推。"]);break}
 case 15:{options(...["硅胶","活性炭"]);const a=['乙酸','丙酸','丁酸','戊酸'];if(i)a.reverse();show(flow('水溶液中由强到弱',a,n),[(i?'非极性吸附剂':'极性吸附剂'),"碳链增长，极性减弱",(a[0]+'吸附最强'),(a[3]+'吸附最弱')],["比较同系物。","限于本例。","亲和性影响顺序。","还要看溶剂。"]);break}
 case 16:{options(...["硅胶","活性炭"]);;show(excessD(i),["x = 苯的体相摩尔分数","x = 0，苯不存在","0 ＜ x ＜ 1，竞争吸附","x = 1，无组成差"],["横轴由零到一。","左端为零。","比较正负。","右端也为零。"]);break}
 case 17:{options(...["富集","相等","亏缺"]);const y=[.7,.5,.3][i];show(bars('示意组成',['体相','表层'],[.5,y],1,'苯的摩尔分数',2),["x = 0.5",('表面层比例 '+y),('差值 '+fm(y-.5,2)),(['正吸附','无相对过量','负吸附'][i])],["固定参照。","读取表层。","表层减体相。","看差值的符号。"]);break}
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
