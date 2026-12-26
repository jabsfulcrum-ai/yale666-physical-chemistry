const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KD,modes=["5kJ","10kJ","0kJ"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:z.read)
}
function lab(){
 return box(status('观察','活化能差速率比较仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="活化能差速率比较仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择活化能之差')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'改变绝对温度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('三档标注 E₁−E₂，单位 kJ/mol。两反应指前因子相同，以第二个速率常数除以第一个。'))
}

const predictions=[["升温十度能让速率常数增至四倍以上吗？","能","取决于活化能和温区。",9],["活化能加倍能直接推出速率加倍吗？","不能","它出现在指数里。",10],["能由正逆活化能推断反应热吗？","能","应使用一致的浓度基准。",14]]
const quizzes=[["正活化能下 ln k 对 1/T 的斜率为正。",false,"斜率为负的活化能除以 R。",6],["同温同指前因子下，势垒较低的路径常数较大。",true,"指数衰减较少。",10],["反应平衡时两个方向都停止。",false,"两向速率相等。",13]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{value("温度 / K");;show(tempKD(i,100),["d ln k/dT = Eₐ/(RT²)","Eₐ = RT² d ln k/dT",('起点 '+i+' K'),('十度倍率 '+fm(stepKD(i,100),3))],["采用浓度基准。","阿伦尼乌斯活化能的定义。","固定活化能。","倍率由整个温区积分得到。"]);break}
 case 5:{options(...["升温","降温"]);const a=i?310:300,b=610-a;show(tempKD(300,100),["d ln k = Eₐ dT/(RT²)","ln(k₂/k₁) = (Eₐ/R)(1/T₁−1/T₂)",(a+' K → '+b+' K'),('常数比 '+fm(Math.exp(1e5/8.314*(1/a-1/b)),4))],["下标指两次温度。","定积分上下限配对。","图示升温倍率。","倒过来取倒数。"]);break}
 case 6:{options(...["50 kJ","100 kJ"]);const e=50*(i+1),g=graph('阿伦尼乌斯图','1000 K / T','ln(k/A)',2,4,-50,0,4,5);show(g.draw(g.series(x=>-e*x/8.314,signal),'纵轴已减去截距 ln A'),["ln k = ln A − Eₐ/(RT)","k = A exp(−Eₐ/RT)",('图中斜率 '+fm(-e/8.314,4)),('Eₐ = '+e+' kJ/mol')],["固定单位取数值。","A 为指前因子。","横轴有缩放。","由负斜率恢复活化能。"]);break}
 case 7:{options(...["常数因子","含温度幂"]);const B=2*i,g=graph('表观活化能','T / K','kJ/mol',300,600,48,62,3,2);show(g.draw(g.series(t=>50+B*.008314*t),'示意 E 固定为 50 kJ/mol'),["k = ATᴮ exp(−E/RT)","d ln k/dT = B/T + E/(RT²)","Eₐ = E + BRT",('B = '+B)],["温度范围较宽时再考虑。","两项求导。","用局部定义。","正的 B 会增加斜率贡献。"]);break}
 case 8:{options(...["300 K","400 K"]);const t=300+100*i;show(tempKD(t,100),["Eₐ/R = 100000/8.314",('起点 '+t+' K'),('终点 '+(t+10)+' K'),('倍率 '+fm(stepKD(t,100)))],["先统一能量单位。","代入起始温度。","升温相同。","分别约为 3.64 和 2.08。"]);break}
 case 9:{options(...["300 K","400 K"]);const t=300+i*100;show(tempKD(t,150),["Eₐ = 150000 J/mol",('起点 '+t+' K'),('低势垒倍率 '+fm(stepKD(t,100))),('高势垒倍率 '+fm(stepKD(t,150)))],["换用更高势垒。","在同温区比较。","沿用上一幕。","分别约 6.96 和 3.00。"]);break}
 case 10:{options(...["5 kJ","10 kJ","0 kJ"]);const d=[5,10,0][i],g=graph('同温比较','T / K','k₂/k₁',300,400,0,60),f=t=>Math.exp(1000*d/(8.314*t));show(g.draw(g.series(f)+g.point(300,f(300)),'低势垒路径的相对优势随升温减弱'),["ΔE = E₁ − E₂","k₂/k₁ = exp(ΔE/RT)",('ΔE = '+d+' kJ/mol'),('倍率 '+fm(f(300)))],["先确认比值方向。","指前因子消去。","代入焦耳。","核对原书 7.42 和 55.11。"]);break}
 case 11:{options(...["低温","高温"]);const g=graph('能量因子','能量示意','相对权重',0,6,0,1,3);show(g.draw(g.series(x=>Math.exp(-x/(1+i)),signal),'只比较指数因子，不代表完整能量分布'),["I—H + H—I","旧键伸长，新键形成","权重 ∝ exp(−E/RT)",(i?'高能态权重增大':'高能态受抑制')],["图 11.4.2 的迎面构型。","相对取向也重要。","同一参考能量。","碰撞不一定导致反应。"]);break}
 case 12:{options(...["正向","逆向"]);;show(peakKD(i),[(i?'逆向势垒 21':'正向势垒 180'),(i?'反向势垒 180':'反向势垒 21'),"ΔU = E正 − E逆",('ΔU = '+(i?'−159':'159')+' kJ/mol')],["图以原书方向排列。","从另一侧量。","共同峰顶消去。","按所选方向取符号。"]);break}
 case 13:{options(...["正向","逆向"]);;show(flow(COPY[p-1].title,["列正逆速率","令两者相等","把浓度移到同侧","按方向取比"],n),["v正 = k₁ cA cB","v逆 = k₋₁ cY cZ","v正 = v逆",(i?'K逆 = k₋₁/k₁':'K正 = k₁/k₋₁')],["正向基元速率。","逆向基元速率。","动态平衡。","反向常数为倒数。"]);break}
 case 14:{options(...["速率推导","热力学推导"]);;show(flow(COPY[p-1].title,["取平衡常数对数","对温度求导","比较同一条斜率","消去共同分母"],n),["ln Kc = ln k₁ − ln k₋₁",(i?'d ln Kc/dT = ΔᵣU°/(RT²)':'d ln Kc/dT = (E₁−E₋₁)/(RT²)'),"E₁ − E₋₁ = ΔᵣU°","Qᵥ = ΔU"],["沿用上幕。","切换两条推导路线。","浓度基准。","恒容且无其他功。"]);break}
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
