const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=ZJ,modes=["200K","400K","800K"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'能隙折合温度 '+z.theta+' K　/　激发态约占 '+Math.round(80*z.p)+' 个位置，取自 80 个副本')
}
function lab(){
 return box(status('观察','正则系综抽样盘',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="正则系综抽样盘"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择双能级系统的能隙')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'改变热浴的温度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('圆盘上一点代表一个完整系统。能隙等于玻尔兹曼常数乘以档位温度。两态均不简并，点数四舍五入。'))
}

const predictions=[["只固定温度，能保证各副本能量相同吗？","不能","正则系综允许能量涨落。",9],["封闭系统能与环境交换热量吗？","能","封闭只限定不交换物质。",8],["相依粒子系统还能用系综平均吗？","能","相互作用计入整个系统的能级。",11]]
const quizzes=[["巨正则系综中固定每个副本的粒子数。",false,"固定化学势、体积和温度。",8],["四个可区分盒子中两个激发，有六种安排。",true,"从四个编号选两个。",13],["按量子态逐项求和后还要再乘简并度。",false,"每个量子态只能算一次。",16]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["独立","相依"]);const e=i?-3:0;show(flow(COPY[p-1].title,["固定两粒子动能","改变两者距离","计入相互作用","合计系统能量"],n),["ε₁ = 4，ε₂ = 6",('Uₚ = '+fm(e,0)),"E = ε₁ + ε₂ + Uₚ",('E = '+(10+e))],["使用同一假定能量单位。","吸引势取负作例。","一对粒子只算一次相互作用。","动能不变，总能量仍可变化。"]);break}
 case 5:{options(...["20 份","40 份","80 份"]);const m=20*2**i;show(bathZJ(400,400,m),[('M = '+m),"P = 1/(1 + e)",('激发副本约 '+Math.round(m/(1+Math.E))+' 份'),('图示频率 '+fm(Math.round(m/(1+Math.E))/m,4))],["每格表示一个系统。","这里能隙等于 kT。","按最接近的整数显示。","连续概率约 0.2689。"]);break}
 case 6:{value("激发概率");;show(bars('两态对平均值的贡献',['基态','激发态'],[0,10*i],10,'加权读数',2,1),[('P₁ = '+fm(i)),('P₀ = '+fm(1-i)),"平均量 = 0 P₀ + 10 P₁",('平均量 = '+fm(i*10))],["概率可以是小数。","两种结果穷尽全部可能。","量值乘概率再相加。","结果位于零与十之间。"]);break}
 case 7:{options(...["一态","两态","三态"]);const g=i+1;show(bars('允许态的分类',['甲','乙'],[1,g],3,'允许微观状态数',0,1),[('Ω = 1 + '+g),('每态概率 '+fm(1/(1+g),3)),('乙类包含 '+g+' 态'),('乙类概率 '+fm(g/(1+g),3))],["孤立且处于平衡。","同一约束下每个允许态等权。","乙类把多个结果归在一起。","分类计数决定概率。"]);break}
 case 8:{options(...["微正则","正则","巨正则"]);const q=['N，V，E','N，V，T','μ，V，T'][i];show(flow(COPY[p-1].title,["刚性壁固定体积",(i?'导热壁':'绝热壁'),(i===2?'能交换粒子':'粒子不能穿过'),('固定 '+q)],n),["V 固定",(i?'T 固定':'E 固定'),(i===2?'μ 固定':'N 固定'),('控制量 '+q)],["对单组分系统。","与热浴接触时温度受控。","粒子库控制化学势。","对应不同的平衡约束。"]);break}
 case 9:{value("热浴温度 / K");const r=termZJ(i);show(bathZJ(i,400),[('T = '+i+' K'),('P₀ = '+fm(1-r.p,4)),('P₁ = '+fm(r.p,4)),('平均能量 / k = '+fm(400*r.p,2)+' K')],["固定温度观察不同副本。","基态能量为零。","激发态能量与 k 之比为 400 K。","读数一般落在两级之间。"]);break}
 case 10:{options(...["小盒","整组"]);;show(flow(COPY[p-1].title,["固定一组小盒","内部允许传热","外壁改为绝热",(i?'观察全部盒子':'只观察一个盒子')],n),["每盒 N、V 固定","整组能量 E总 固定",(i?'总粒子数 = MN':'其余盒子是热浴'),(i?'整组按孤立系统处理':'小盒近似服从正则分布')],["M 为盒子数。","整组不向外传热。","单盒能量可以变。","热浴近似需要大量副本。"]);break}
 case 11:{options(...["盒内","盒间"]);;show(flow(COPY[p-1].title,["写整组哈密顿量","拆出各子系统","另记微弱耦合","近似求整体能量"],n),["Ĥ总 = Σ Ĥᵢ + Ĥ耦合",(i?'Ĥ耦合 很小':'Ĥᵢ 含盒内相互作用'),"Ĥᵢ ψ = E ψ","E总 ≈ Σ nᵢ Eᵢ"],["各小盒可按位置编号。","只略去盒间耦合的能量修正。","先求小盒允许的系统能级。","再按占据数求和。"]);break}
 case 12:{value("激发副本数");;show(distZJ(i),["M = 4",('n₁ = '+i+'，n₀ = '+(4-i)),"E₀ = 0，E₁ = ε",('E总 = '+i+' ε')],["每个副本有两个选择。","副本数守恒。","能隙记为 ε。","选不同列相当于改变总能量条件。"]);break}
 case 13:{value("激发副本数");const w=[1,4,6,4,1][i];show(distZJ(i),["Ω = M! / Π nᵢ!",('Ω = 4! / ('+i+'! × '+(4-i)+'!)'),('排列数 '+w),('固定这列时 P₁ = '+fm(i/4))],["先排四个编号。","同态内部互换不重复计。","中央一列有六行。","任选一盒处于激发态的概率。"]);break}
 case 14:{options(...["分布甲","分布乙","合并"]);const v=[[2,0,1],[1,2,0],[1.5,1,.5]][i];show(bars('占据数',['E = 0','E = 1','E = 2'],v,2,'每种分布各有三种排法',1,i),["甲为 (2, 0, 1)","乙为 (1, 2, 0)",('零级占据数 '+fm(v[0],1)),('零级概率 '+fm(v[0]/3,3))],["由一个盒子承担两份能量。","由两个盒子各承担一份。","合并时按排列数加权。","平均占据数除以三。"]);break}
 case 15:{value("温度 / K");const r=termZJ(i);show(populationZJ(i,400),["Pᵢ ∝ exp(−Eᵢ/kT)",('激发权重 '+fm(r.w,4)),('权重和 '+fm(r.q,4)),('P₁ = '+fm(r.p,4))],["由最概然分布得到。","基态权重为一。","全部概率应当加到一。","固定能隙时升温提高激发概率。"]);break}
 case 16:{options(...["一重","二重","四重"]);const g=2**i,w=g/Math.E;show(bars('按能级合并',['基态','激发能级'],[1,w],1.6,'能隙取 kT',3,1),["Q = Σ exp(−Eᵢ/kT)",('ω₁ = '+g),('Q = 1 + '+g+' exp(−1)'),('P激发 = '+fm(w/(1+w),4))],["先按量子态求和。","这里只改变上能级简并度。","合并各态时乘简并度。","能级概率等于该级所有态的概率之和。"]);break}
 case 17:{value("温度 / K");const r=termZJ(i);show(populationZJ(i,400),["U = Σ Pᵢ Eᵢ",('U / k = '+fm(400*r.p,3)+' K'),"pᵢ = −(∂Eᵢ/∂V)ɴ",('Cᵥ / k = '+fm(r.cv,4))],["每态按概率计入。","能隙与 k 之比为 400 K。","平均压力也按同一概率求和。","热容由平均能量对温度求导。"]);break}
 case 18:{value("温度 / K");const r=termZJ(i);show(bathZJ(i,400),[('Q = '+fm(r.q,5)),"A = −kT ln Q",('A / kT = '+fm(-Math.log(r.q),5)),('S / k = '+fm(Math.log(r.q)+400*r.p/i,5))],["两个量子态都不简并。","取自然对数。","固定粒子数与体积。","用 S = (U − A)/T 检查。"]);break}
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
