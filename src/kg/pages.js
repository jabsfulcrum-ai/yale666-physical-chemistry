const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KG,modes=["单链","支链","终止"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:z.read)
}
function lab(){
 return box(status('观察','链传递计数台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="链传递计数台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','切换传递方式')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'走到下一代')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('初始只有一名传递者。支链档每次分成两支，终止档从第三代起归零。代数只表示先后，不代表反应时间。'))
}

const predictions=[["单链能在传递者数不变时生成很多产物吗？","能","传递者反复被接替。",5],["产物能阻滞自身的净生成吗？","能","HBr 与 Br₂ 竞争 H·。",11],["支链能一直套用稳态式吗？","不能","增长压过损失时可能不存在稳定解。",19]]
const quizzes=[["链阻滞必定使传递者总数减少。",false,"反应四使 H· 变成 Br·。",9],["两种自由原子的收支相加能抵消传递项。",true,"传递改变身份，不改变总数。",10],["二分支第五代的三十二个包含了所有先前代。",false,"这是当代数目。",15]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["反应前","反应后"]);;show(bars('一次引发',['Cl₂','Cl·','M'],i?[0,2,1]:[1,0,1],2,'按粒子计数',0,1),["Cl₂ + M → 2 Cl· + M","ΔN = 2 − 0",('自由原子数 '+2*i),"引发使链开始"],["能量交换。","按一次事件。","比较前后。","装置从其中一个开始计数。"]);break}
 case 5:{value("完整循环数");;show(treeKG(0,i),["Cl· + H₂ → HCl + H·","H· + Cl₂ → HCl + Cl·","H₂ + Cl₂ → 2 HCl",('累计 HCl '+2*i+' 个')],["先交出活性。","再交回来。","相消得到净式。","这里把一轮视作一代。"]);break}
 case 6:{value("代数");;show(treeKG(2,i),["Cl· + Cl· + M → Cl₂ + M","ΔN = 0 − 2",('所跟踪的链剩 '+(i<3?1:0)+' 个'),"终止后不再传递"],["两名传递者相遇。","同时失去活性。","只显示一条链。","先前的产物仍在。"]);break}
 case 7:{value("提前终止的代数");;show(bars('累计产物',['完整','截短'],[20,2*i],20,'以每轮两份、完整十轮计',0,1),["N传递者 = 1","每轮生成 2 HCl",('截短后共 '+2*i+' 个'),('少生成 '+(20-2*i)+' 个')],["示意一条单链。","按完整循环计数。","累计到终止时。","不能把少生成量当作被消耗量。"]);break}
 case 8:{value("阻滞项 x");;show(inhibitKG(i),["P′ = kA√B/(1+k′P/B)","x = k′P/B","P′₀ = kA√B",('P′/P′₀ = '+fm(1/(1+i),3))],["式中的常数由实验拟合。","单独提出分母的附加项。","保持原料浓度不变。","阻滞项为一时速率减半。"]);break}
 case 9:{options(...["传递一","传递二","阻滞"]);;show(flow(COPY[p-1].title,["Br· + H₂ → HBr + H·","H· + Br₂ → HBr + Br·","H· + HBr → H₂ + Br·",(['r₂ 生成一份','r₃ 生成一份','r₄ 消耗一份'][i])],n),["r₂ = k₂XA","r₃ = k₃YB","r₄ = k₄YP","P′ = r₂ + r₃ − r₄"],["引发 r₁ = k₁B。","终止 r₅ = k₅X²。","阻滞与第二步相逆。","式 11.7.2。"]);break}
 case 10:{value("相对 Br₂ 浓度");const g=graph('自由溴原子','相对 Br₂ 浓度','相对 X',0,4,0,2);show(g.draw(g.series(Math.sqrt)+g.point(i,Math.sqrt(i)),'只画稳态关系'),["X′ = 2r₁ − r₂ + r₃ + r₄ − 2r₅","Y′ = r₂ − r₃ − r₄","X′ + Y′ ≈ 0，r₁ ≈ r₅",('X ≈ √(k₁B/k₅) → '+fm(Math.sqrt(i),3))],["一次引发或终止涉及两个 X。","写出 Y 的收支。","稳态忽略积累。","取浓度的非负根。"]);break}
 case 11:{value("阻滞项 x");;show(bars('H· 的去路',['传递','阻滞'],[1/(1+i),i/(1+i)],1,'速率相对 r₂',3,0),["r₂ ≈ r₃ + r₄","k₂XA ≈ Y(k₃B + k₄P)","Y ≈ k₂XA/(k₃B + k₄P)",('r₃/r₂ ≈ '+fm(1/(1+i),3))],["从氢原子稳态开始。","代入质量作用定律。","把 Y 解出来。","阻滞会分走一部分。"]);break}
 case 12:{value("阻滞项 x");const r=1/(1+i);show(bars('产物收支',['r₂','r₃','r₄','净值'],[1,r,1-r,2*r],2,'各项相对 r₂',3,3),["P′ − Y′ = 2r₃","P′ ≈ 2k₃BY","P′ ≈ 2k₂XA/(1+k₄P/(k₃B))","P′ ≈ kA√B/(1+k′P/B)"],["阻滞项直接相消。","它仍通过 Y 影响结果。","再用稳态 X。","形式与实验相符。"]);break}
 case 13:{value("浓度比的负对数");;show(bars('相差的数量级',['Br 与 Br','H 与 Br','H 与 H'],[0,i,2*i],12,'以两溴原子复合作基准',0,2),[('Y/X = 10^−'+i),"r基准 ∝ X²",('XY/X² = 10^−'+i),('Y²/X² = 10^−'+2*i)],["比较传递者的数量。","稳定的归一基准。","仅一次小浓度因子。","两次因子使贡献更小。"]);break}
 case 14:{options(...["溴与氢","碘与氢","溴与溴化氢"]);const a=[74,155,176];show(bars('可能路径的势垒',['Br·+H₂','I·+H₂','Br·+HBr'],a,180,'活化能，单位 kJ/mol',0,i),[(['Br· + H₂ → HBr + H·','I· + H₂ → HI + H·','Br· + HBr → Br₂ + H·'][i]),('Eₐ ≈ '+a[i]+' kJ/mol'),"k = A exp(−Eₐ/RT)","再核对实验方程"],["先确认比较的反应。","注意第三条是阻滞步骤的逆向。","同温下比较指数项。","机理还需独立验证。"]);break}
 case 15:{value("代数 g");;show(treeKG(1,i),["N₀ = 1","N下一代 = 2N本代",('本代个数 '+2**i),('累计个数 '+(2**(i+1)-1))],["从一个开始。","暂不考虑损失。","按指数增长。","按等比数列求和。"]);break}
 case 16:{options(...["热积累","支链增殖"]);;show(flow(COPY[p-1].title,[(i?'消耗一个传递者':'反应放热'),(i?'生成多个后继者':'放热快于散热'),(i?'增殖超过损失':'体系升温'),(i?'反应通路增多':'可能进一步加速')],n),[(i?'看活性粒子数 N':'看温度 T'),(i?'增殖与终止竞争':'放热与散热竞争'),(i?'N 可能持续增大':'T 可能持续升高'),"判断需要实际体系数据"],["两种机制关注不同量。","保留损失。","正反馈可能出现。","示意图不给出操作范围。"]);break}
 case 17:{options(...["起点","第一步","第二步"]);;show(bars('逐步数传递者',['H·','O','HO·'],[[1,0,0],[0,1,1],[1,0,2]][i],2,'仅统计这组连续步骤中的活性粒子',0,i),["H· + O₂ → HO· + O","O + H₂ → HO· + H·","ΔN = (2 − 1) + (2 − 1)",('这一步结束时有 '+(1+i)+' 个')],["第一步分支。","第二步快速跟进。","合并得净增二。","尚未扣除其他终止反应。"]);break}
 case 18:{options(...["壁面失活","转为弱活性","重新传递"]);;show(flow(COPY[p-1].title,[(['H· 到达壁面','H· 与 O₂ 相遇','追踪 HO₂·'][i]),(['表面消除活性','M 带走能量','后续反应产生 HO·'][i]),(['传递者少一个','短期退出快速传递','重回传递循环'][i]),"重新核对净损失"],n),["引发贡献为正","单链传递净增为零","分支贡献为正",(['计入壁面损失','计入有效终止','需修订原损失项'][i])],["数活跃传递者。","更换身份不影响数目。","比较净增加量。","损失项受机理假设限制。"]);break}
 case 19:{options(...["损失较快","两者相等","增长较快"]);const d=[.5,0,-.1][i],g=graph('计数示意','相对时间','相对活性量',0,4,0,5,4,5),f=t=>d?(1-Math.exp(-d*t))/d:t;show(g.draw(g.series(f)+g.point(4,f(4)),'初始为零，归一供给 s = 1'),["N′ = s + gN − lN",('l − g = '+d),(d>0?'N稳 = s/(l−g) = 2':'没有有限的非负稳态解'),('末端 N = '+fm(f(4),3))],["供给、增殖与损失。","合并同类项。","稳态条件受分母限制。","曲线取动态方程的解。"]);break}
 case 20:{options(...["边界图","速率图","组成表"]);;show(flow(COPY[p-1].title,[(['图 11.7.1','图 11.7.2','表 11.7.1'][i]),(['横轴温度','横轴压力','指定可燃气体与空气'][i]),(['纵轴为压力的对数','纵轴反应速率','比较体积分数'][i]),(['沿等温线读交点','识别稳态失效区','检查上下限的单位'][i])],n),["选定物系",(['比较温度和压力','保持温度一定','固定其余测量条件'][i]),"区分区间与边界","不可跨体系套用"],["先看图注。","接着看坐标。","交点是条件改变的位置。","保留实验条件。"]);break}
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
