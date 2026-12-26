const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=ZB,modes=["分布Ⅰ","分布Ⅱ","分布Ⅲ"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'总能量固定为 9hν/2　/　依次读 A、B、C 的振动量子数')
}
function lab(){
 return box(status('观察','三振子微态计数台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="三振子微态计数台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择一种能级分布')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'按列举次序浏览本档微态')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('振子固定在三个可区分的位置。拖动仅翻看允许的排列，时间次序不表示碰撞过程。'))
}

const predictions=[["只用粒子数守恒，能筛出所有且仅有的允许分布吗？","不能","还要检查能量约束。",4],["交换两个固定位置的不同激发，能产生新微态吗？","能","位置可以辨认，整列发生变化。",8],["两个全同粒子只对调标签，能产生新微态吗？","不能","占据数没有改变。",13]]
const quizzes=[["能级简并时，同一能级分布能对应多种状态分布。",true,"同一层还可以在不同态之间分配。",7],["两个全同粒子进入三个态且占据数不限，有九种微态。",false,"两道隔板和两个粒子共有六种排列。",15],["系统总微态数等于各个允许分布微态数的乘积。",false,"各分布互不相交，应该求和。",17]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["Ⅰ","Ⅱ","Ⅲ"]);const a=countsB[i];show(distributionB(i),["N = Σ nᵢ",('N = '+a.join(' + ')+' = 3'),"U = Σ nᵢ εᵢ","U = 9hν/2"],["对各个能级求和。","四个数从零级排到三级。","每级粒子数乘对应能量。","三种分布都满足两个条件。"]);break}
 case 5:{options(...["Ⅰ","Ⅱ","Ⅲ"]);;show(distributionB(i),["εᵥ = (v + 1/2)hν","U/(hν) = 9/2","Σ v nᵥ = 9/2 − 3/2","n₁ + 2n₂ + 3n₃ = 3"],["各位置振动频率相同。","用 hν 作能量单位。","扣掉全部零点能。","零级不贡献激发量子，仍要计入粒子数。"]);break}
 case 6:{options(...["Ⅱ","Ⅲ","Ⅰ"]);const j=[1,2,0][i];show(distributionB(j),[('最高 v = '+(3-i)),(['3 + 0 + 0','2 + 1 + 0','1 + 1 + 1'][i]),('n = ('+countsB[j].join(', ')+')'),('分布 '+['Ⅱ','Ⅲ','Ⅰ'][i])],["只讨论本题的总能量。","列出三个位置的量子数，不分顺序。","改写成每一级的粒子数。","按原表编号对照。"]);break}
 case 7:{value("排法");;show(compartmentsB(i-1),["gᵢ = 3","nᵢ = 2","nᵢ = n_a + n_b + n_c",('占据数 '+['200','020','002','110','101','011'][i-1].split('').join('，'))],["一个能级有三个态。","两个全同粒子处在这一层。","层内计数相加。","这三个数的总和都等于二。"]);break}
 case 8:{options(...["Ⅰ","Ⅱ","Ⅲ"]);;show(statesB(i),[('分布 ('+countsB[i].join(',')+')'),('位置 A、B、C'),('第一列 '+model.state(i,0).levels.join('，')),('W = '+[1,3,6][i])],["先给出分布。","三个位置可以区分。","列内记录各位置的 v。","数一遍互不重复的列。"]);break}
 case 9:{value("微态序号");const a=model.state(2,(i-.5)/6).levels;show(statesB(2,i-1),[('A 取 '+a[0]+'，三选一'),('B 取 '+a[1]+'，二选一'),('C 取 '+a[2]+'，只剩一种'),"W = 3 × 2 × 1 = 6"],["A 可选零、一、二。","除去 A 已选的量子数。","最后一只必须取剩下的量子数。","三个步骤的选择数相乘。"]);break}
 case 10:{options(...["Ⅰ","Ⅱ","Ⅲ"]);const w=[1,3,6][i];show(statesB(i),["N! = 3! = 6",('Π nᵢ! = '+countsB[i].join('! × ')+'!'),('重数 '+6/w),('W = 6 / '+6/w+' = '+w)],["先按所有名额可分辨排列。","每层内部的重排都要除去。","零和一的阶乘都等于一。","对应 g 都为一的定域子。"]);break}
 case 11:{value("态数 g");;show(bars('两个位置的组合',['A','B','组合'],[i,i,i*i],25,'两位置可以选同一个量子态',0),[('A 有 '+i+' 种选择'),('B 有 '+i+' 种选择'),('组合 '+i+' × '+i+' = '+i*i),"一般为 gⁿ"],["A 与 B 可以区分。","B 不受 A 的选择影响。","两步独立选择。","n 个可分辨的位置都在这一级。"]);break}
 case 12:{options(...["Ⅰ","Ⅱ","Ⅲ"]);;show(statesB(i),["W₁ = N! / Π nᵢ!","W₂ = Π gᵢⁿⁱ","W_D = N! Π(gᵢⁿⁱ/nᵢ!)",('本例 W = '+[1,3,6][i])],["分给不同能级。","每项指数都是该级的占据数 nᵢ。","将两步相乘。","每个 g 都是一，只剩第一步。"]);break}
 case 13:{options(...["Ⅰ","Ⅱ","Ⅲ"]);;show(distributionB(i),["每级 gᵢ = 1",('占据数 '+countsB[i].join('，')),('有位置标签 W = '+[1,3,6][i]),"没有位置标签 W = 1"],["一个能级只有一个态。","各态占据数完全确定。","定域情形还要分配位置。","全同离域子只保留这一组占据数。"]);break}
 case 14:{value("排法");;show(compartmentsB(i-1),["同态有 3 种","分居两态有 3 种",('当前 '+(i<=3?'同态':'分居两态')),"合计 3 + 3 = 6"],["选择放两个粒子的那一格。","等价于选择留下哪一个空格。","粒子没有标签。","两类情形互不重叠。"]);break}
 case 15:{value("排法");;show(compartmentsB(i-1,true),["隔板数 g − 1","总位置 n + g − 1","Wᵢ = (n + g − 1)!/[n!(g − 1)!]","Wᵢ = 4!/(2!2!) = 6"],["此处用 n 表示该层粒子数。","选出 n 个位置放粒子，其他位置放隔板。","多能级按各级的 Wᵢ 相乘。","此例有两块隔板与两个粒子。"]);break}
 case 16:{value("态数 g");const a=i*(i+1)/2,b=i*i/2;show(bars('两个全同粒子',['精确','近似'],[a,b],a,'占据数不限，比较组合式与稀薄近似',1),["Wᵢ = g(g + 1)/2","Wᵢ ≈ g²/2",('相对误差 '+fm(100/(i+1))+'%'),"W_D ≈ Π(gᵢⁿⁱ/nᵢ!)"],["用 n 等于二展开。","g 远大于二时忽略加一。","以精确值为分母，误差为一除以 g 加一。","与定域公式相比，少一个 N! 因子。"]);break}
 case 17:{options(...["Ⅰ","Ⅱ","Ⅲ"]);const w=[1,3,6];show(bars('三个互斥的分布',['Ⅰ','Ⅱ','Ⅲ'],w,6,'各分布微态数　/　定域三振子',0,i),[('当前 W = '+w[i]),"Ω = Σ W_D","Ω = 1 + 3 + 6","Ω = 10"],["橙色对应当前分布。","遍历满足约束的分布。","各列没有重合。","三振子原题的总数。"]);break}
 case 18:{value("激发量子数");const w=(i+1)*(i+2)/2;show(bars('三个固定位置',['0','1','2','3','4','5'],[1,3,6,10,15,21],21,'左列是总激发量子数，右列是总微态数',0,i),[('U / hν = '+(i+1.5)),('v_A + v_B + v_C = '+i),"Ω = (q + 2)(q + 1)/2",('Ω = '+w)],["加上三份零点能。","三个非负整数相加。","把 q 个激发量子用两道隔板分给三个位置。","三份激发恢复十个微态。"]);break}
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
 const pretty=s=>s.replace(/_([A-Za-z0-9\u4e00-\u9fff]+)/g,'<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=row.split(/([A-Za-zα-ωΑ-Ω̂]+(?:_[A-Za-z0-9\u4e00-\u9fff]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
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
